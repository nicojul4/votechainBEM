// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title VoteChainBEM
 * @notice Sistem E-Voting terdesentralisasi untuk Pemilihan Umum BEM Pradita University.
 * @dev Mengimplementasikan RBAC (KPU Admin & Verifikator DPT), Phase State Machine,
 *      Dual Anti-Double Voting (Wallet + Hash NIM), Proof-of-Vote Soulbound Token (ERC-721),
 *      serta dukungan Multi-Periode Pemilu (currentRound) tanpa menghapus riwayat periode sebelumnya.
 */
contract VoteChainBEM is ERC721, AccessControl, ReentrancyGuard {
    bytes32 public constant VERIFIER_ROLE = keccak256("VERIFIER_ROLE");

    enum Phase {
        Registration,
        Voting,
        Ended
    }

    struct Candidate {
        uint256 id;
        string name;
        string visionMission;
        uint256 voteCount;
    }

    struct RoundSummary {
        string title;
        uint256 candidateCount;
        uint256 totalVotes;
        uint256 totalRegisteredVoters;
    }

    string public electionTitle;
    Phase public currentPhase;
    uint256 public currentRound = 1;
    uint256 public candidateCount;
    uint256 public totalVotes;
    uint256 public totalRegisteredVoters;

    uint256 private _nextTokenId = 1;

    mapping(uint256 => RoundSummary) public roundSummaries;
    mapping(uint256 => mapping(uint256 => Candidate)) private _candidatesByRound;
    mapping(uint256 => mapping(address => bool)) private _registeredWallet;
    mapping(uint256 => mapping(bytes32 => bool)) private _registeredNim;
    mapping(uint256 => mapping(address => bytes32)) private _walletToNimHash;
    mapping(uint256 => mapping(address => bool)) private _votedWallet;
    mapping(uint256 => mapping(bytes32 => bool)) private _votedNim;
    mapping(uint256 => mapping(address => uint256)) private _voterTokenId;

    event CandidateAdded(uint256 indexed candidateId, string name);
    event PhaseChanged(Phase indexed previousPhase, Phase indexed newPhase);
    event ElectionTitleUpdated(string newTitle);
    event NewElectionStarted(uint256 indexed newRound, string title);
    event VoterRegistered(
        address indexed wallet,
        bytes32 indexed nimHash,
        address indexed verifier
    );
    event VoteCast(
        address indexed voter,
        uint256 indexed candidateId,
        uint256 indexed tokenId,
        uint256 timestamp
    );

    error InvalidPhase(Phase expected, Phase actual);
    error InvalidPhaseTransition(Phase from, Phase to);
    error InsufficientCandidates(uint256 current, uint256 required);
    error EmptyInput(string field);
    error ZeroAddress();
    error ZeroNimHash();
    error WalletAlreadyRegistered(address wallet);
    error NimAlreadyRegistered(bytes32 nimHash);
    error NotRegisteredVoter(address wallet);
    error AlreadyVotedWallet(address wallet);
    error AlreadyVotedNim(bytes32 nimHash);
    error InvalidCandidate(uint256 candidateId);
    error SoulboundTokenNonTransferable();

    modifier inPhase(Phase expected) {
        if (currentPhase != expected) {
            revert InvalidPhase(expected, currentPhase);
        }
        _;
    }

    /**
     * @param _electionTitle Judul pemilihan umum (mis. "Pemilu Raya BEM Pradita University 2026").
     */
    constructor(
        string memory _electionTitle
    ) ERC721("VoteChain Proof-of-Vote", "VPOW") {
        if (bytes(_electionTitle).length == 0) {
            revert EmptyInput("electionTitle");
        }
        electionTitle = _electionTitle;
        currentPhase = Phase.Registration;

        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
        _grantRole(VERIFIER_ROLE, msg.sender);
    }

    function isRegisteredWallet(address wallet) external view returns (bool) {
        return _registeredWallet[currentRound][wallet];
    }

    function isRegisteredNim(bytes32 nimHash) external view returns (bool) {
        return _registeredNim[currentRound][nimHash];
    }

    function walletToNimHash(address wallet) external view returns (bytes32) {
        return _walletToNimHash[currentRound][wallet];
    }

    function hasVotedWallet(address wallet) external view returns (bool) {
        return _votedWallet[currentRound][wallet];
    }

    function hasVotedNim(bytes32 nimHash) external view returns (bool) {
        return _votedNim[currentRound][nimHash];
    }

    function voterTokenId(address wallet) external view returns (uint256) {
        return _voterTokenId[currentRound][wallet];
    }

    /**
     * @notice Memperbarui judul pemilu sebelum pemungutan suara dimulai.
     */
    function setElectionTitle(
        string calldata newTitle
    ) external onlyRole(DEFAULT_ADMIN_ROLE) inPhase(Phase.Registration) {
        if (bytes(newTitle).length == 0) {
            revert EmptyInput("newTitle");
        }
        electionTitle = newTitle;
        emit ElectionTitleUpdated(newTitle);
    }

    /**
     * @notice Memberikan hak akses VERIFIER_ROLE kepada panitia verifikator DPT.
     */
    function grantVerifier(
        address account
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        if (account == address(0)) {
            revert ZeroAddress();
        }
        _grantRole(VERIFIER_ROLE, account);
    }

    /**
     * @notice Mencabut hak akses VERIFIER_ROLE dari panitia verifikator DPT.
     */
    function revokeVerifier(
        address account
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        if (account == address(0)) {
            revert ZeroAddress();
        }
        _revokeRole(VERIFIER_ROLE, account);
    }

    /**
     * @notice Menambahkan pasangan calon baru (hanya KPU Admin pada fase Registration).
     */
    function addCandidate(
        string calldata name,
        string calldata visionMission
    ) external onlyRole(DEFAULT_ADMIN_ROLE) inPhase(Phase.Registration) {
        if (bytes(name).length == 0) {
            revert EmptyInput("name");
        }
        if (bytes(visionMission).length == 0) {
            revert EmptyInput("visionMission");
        }

        uint256 newId = ++candidateCount;
        _candidatesByRound[currentRound][newId] = Candidate({
            id: newId,
            name: name,
            visionMission: visionMission,
            voteCount: 0
        });

        emit CandidateAdded(newId, name);
    }

    /**
     * @notice Mengubah fase pemilu secara berurutan: Registration -> Voting -> Ended.
     */
    function setPhase(Phase newPhase) external onlyRole(DEFAULT_ADMIN_ROLE) {
        Phase prev = currentPhase;
        if (uint8(newPhase) != uint8(prev) + 1) {
            revert InvalidPhaseTransition(prev, newPhase);
        }
        if (newPhase == Phase.Voting && candidateCount < 2) {
            revert InsufficientCandidates(candidateCount, 2);
        }

        currentPhase = newPhase;
        emit PhaseChanged(prev, newPhase);
    }

    /**
     * @notice Memulai periode pemilu baru setelah fase Ended tanpa menghapus riwayat periode sebelumnya.
     * @param newTitle Judul pemilu baru (kosongkan untuk mempertahankan judul sebelumnya).
     * @param keepCandidates Jika true, daftar kandidat periode sebelumnya disalin dengan suara direset ke 0.
     */
    function startNewElection(
        string calldata newTitle,
        bool keepCandidates
    ) external onlyRole(DEFAULT_ADMIN_ROLE) inPhase(Phase.Ended) {
        uint256 prevRound = currentRound;
        uint256 prevCandidateCount = candidateCount;

        roundSummaries[prevRound] = RoundSummary({
            title: electionTitle,
            candidateCount: prevCandidateCount,
            totalVotes: totalVotes,
            totalRegisteredVoters: totalRegisteredVoters
        });

        uint256 nextRound = prevRound + 1;
        currentRound = nextRound;

        if (bytes(newTitle).length > 0) {
            electionTitle = newTitle;
            emit ElectionTitleUpdated(newTitle);
        }

        if (keepCandidates) {
            for (uint256 i = 1; i <= prevCandidateCount; ++i) {
                Candidate storage prevCandidate = _candidatesByRound[prevRound][i];
                _candidatesByRound[nextRound][i] = Candidate({
                    id: i,
                    name: prevCandidate.name,
                    visionMission: prevCandidate.visionMission,
                    voteCount: 0
                });
            }
            candidateCount = prevCandidateCount;
        } else {
            candidateCount = 0;
        }

        totalVotes = 0;
        totalRegisteredVoters = 0;
        currentPhase = Phase.Registration;

        emit NewElectionStarted(nextRound, electionTitle);
        emit PhaseChanged(Phase.Ended, Phase.Registration);
    }

    /**
     * @notice Mendaftarkan pemilih ke DPT on-chain menggunakan wallet & hash NIM (keccak256(nim, salt)).
     */
    function registerVoter(
        address wallet,
        bytes32 nimHash
    ) external onlyRole(VERIFIER_ROLE) inPhase(Phase.Registration) {
        if (wallet == address(0)) {
            revert ZeroAddress();
        }
        if (nimHash == bytes32(0)) {
            revert ZeroNimHash();
        }
        if (_registeredWallet[currentRound][wallet]) {
            revert WalletAlreadyRegistered(wallet);
        }
        if (_registeredNim[currentRound][nimHash]) {
            revert NimAlreadyRegistered(nimHash);
        }

        _registeredWallet[currentRound][wallet] = true;
        _registeredNim[currentRound][nimHash] = true;
        _walletToNimHash[currentRound][wallet] = nimHash;
        unchecked {
            ++totalRegisteredVoters;
        }

        emit VoterRegistered(wallet, nimHash, msg.sender);
    }

    /**
     * @notice Memberikan suara kepada pasangan calon dan mencetak Soulbound Token (SBT) bukti pilih.
     */
    function castVote(
        uint256 candidateId
    ) external nonReentrant inPhase(Phase.Voting) {
        if (!_registeredWallet[currentRound][msg.sender]) {
            revert NotRegisteredVoter(msg.sender);
        }
        if (_votedWallet[currentRound][msg.sender]) {
            revert AlreadyVotedWallet(msg.sender);
        }

        bytes32 nimHash = _walletToNimHash[currentRound][msg.sender];
        if (_votedNim[currentRound][nimHash]) {
            revert AlreadyVotedNim(nimHash);
        }
        if (candidateId == 0 || candidateId > candidateCount) {
            revert InvalidCandidate(candidateId);
        }

        _votedWallet[currentRound][msg.sender] = true;
        _votedNim[currentRound][nimHash] = true;
        unchecked {
            ++_candidatesByRound[currentRound][candidateId].voteCount;
            ++totalVotes;
        }

        uint256 tokenId = _nextTokenId++;
        _voterTokenId[currentRound][msg.sender] = tokenId;
        _safeMint(msg.sender, tokenId);

        emit VoteCast(msg.sender, candidateId, tokenId, block.timestamp);
    }

    /**
     * @notice Mengambil data satu pasangan calon berdasarkan ID (1-based) pada periode aktif.
     */
    function getCandidate(
        uint256 candidateId
    ) external view returns (Candidate memory) {
        if (candidateId == 0 || candidateId > candidateCount) {
            revert InvalidCandidate(candidateId);
        }
        return _candidatesByRound[currentRound][candidateId];
    }

    /**
     * @notice Mengambil seluruh daftar pasangan calon beserta perolehan suaranya pada periode aktif.
     */
    function getAllCandidates() external view returns (Candidate[] memory) {
        Candidate[] memory list = new Candidate[](candidateCount);
        for (uint256 i = 0; i < candidateCount; ++i) {
            list[i] = _candidatesByRound[currentRound][i + 1];
        }
        return list;
    }

    /**
     * @dev Mengunci transfer & burn ERC-721 agar Proof-of-Vote bersifat Soulbound (hanya minting dari address(0)).
     */
    function _update(
        address to,
        uint256 tokenId,
        address auth
    ) internal override returns (address) {
        address from = _ownerOf(tokenId);
        if (from != address(0)) {
            revert SoulboundTokenNonTransferable();
        }
        return super._update(to, tokenId, auth);
    }

    function supportsInterface(
        bytes4 interfaceId
    ) public view override(ERC721, AccessControl) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}
