const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("VoteChainBEM Smart Contract", function () {
  const ELECTION_TITLE = "Pemilu Raya BEM Pradita University 2026";
  const SALT = "pradita-bem-2026-salt";

  function hashNim(nim) {
    return ethers.solidityPackedKeccak256(["string", "string"], [nim, SALT]);
  }

  async function deployFixture() {
    const [admin, verifier, voter1, voter2, attacker, voter1AltWallet] =
      await ethers.getSigners();

    const VoteChainBEM = await ethers.getContractFactory("VoteChainBEM");
    const contract = await VoteChainBEM.deploy(ELECTION_TITLE);
    await contract.waitForDeployment();

    await contract.grantVerifier(verifier.address);

    return {
      contract,
      admin,
      verifier,
      voter1,
      voter2,
      attacker,
      voter1AltWallet,
    };
  }

  describe("1. Inisialisasi & RBAC", function () {
    it("mengatur judul pemilu, fase Registration, dan role admin/verifier dengan benar", async function () {
      const { contract, admin, verifier } = await deployFixture();

      expect(await contract.electionTitle()).to.equal(ELECTION_TITLE);
      expect(await contract.currentPhase()).to.equal(0); // Phase.Registration

      const DEFAULT_ADMIN_ROLE = await contract.DEFAULT_ADMIN_ROLE();
      const VERIFIER_ROLE = await contract.VERIFIER_ROLE();
      expect(await contract.hasRole(DEFAULT_ADMIN_ROLE, admin.address)).to.be
        .true;
      expect(await contract.hasRole(VERIFIER_ROLE, verifier.address)).to.be
        .true;
    });

    it("menolak non-admin menambahkan pasangan calon", async function () {
      const { contract, attacker } = await deployFixture();
      await expect(
        contract
          .connect(attacker)
          .addCandidate("Paslon Illegal", "Visi Misi")
      ).to.be.revertedWithCustomError(
        contract,
        "AccessControlUnauthorizedAccount"
      );
    });

    it("menolak non-verifier mendaftarkan pemilih ke DPT", async function () {
      const { contract, attacker, voter1 } = await deployFixture();
      await expect(
        contract
          .connect(attacker)
          .registerVoter(voter1.address, hashNim("202401001"))
      ).to.be.revertedWithCustomError(
        contract,
        "AccessControlUnauthorizedAccount"
      );
    });
  });

  describe("2. Alur Normal Pemilu & Proof-of-Vote SBT", function () {
    it("menjalankan alur penuh: tambah paslon -> registrasi DPT -> voting -> cetak SBT -> tutup pemilu", async function () {
      const { contract, admin, verifier, voter1, voter2 } =
        await deployFixture();

      // Admin menambahkan 2 paslon
      await expect(
        contract
          .connect(admin)
          .addCandidate("Paslon 01 - Andi & Budi", "Transparan & Inovatif")
      )
        .to.emit(contract, "CandidateAdded")
        .withArgs(1, "Paslon 01 - Andi & Budi");

      await contract
        .connect(admin)
        .addCandidate("Paslon 02 - Citra & Dimas", "Kolaboratif & Berdaya");

      expect(await contract.candidateCount()).to.equal(2);

      // Verifier mendaftarkan voter1 dan voter2
      const nim1Hash = hashNim("202401001");
      const nim2Hash = hashNim("202401002");

      await expect(
        contract.connect(verifier).registerVoter(voter1.address, nim1Hash)
      )
        .to.emit(contract, "VoterRegistered")
        .withArgs(voter1.address, nim1Hash, verifier.address);

      await contract.connect(verifier).registerVoter(voter2.address, nim2Hash);
      expect(await contract.totalRegisteredVoters()).to.equal(2);

      // Admin membuka fase Voting
      await expect(contract.connect(admin).setPhase(1))
        .to.emit(contract, "PhaseChanged")
        .withArgs(0, 1);

      // Voter 1 memilih Paslon 1 dan mendapat SBT tokenId 1
      await expect(contract.connect(voter1).castVote(1))
        .to.emit(contract, "VoteCast")
        .withArgs(voter1.address, 1, 1, (ts) => ts > 0);

      expect(await contract.ownerOf(1)).to.equal(voter1.address);
      expect(await contract.voterTokenId(voter1.address)).to.equal(1);
      expect(await contract.hasVotedWallet(voter1.address)).to.be.true;
      expect(await contract.hasVotedNim(nim1Hash)).to.be.true;

      // Voter 2 memilih Paslon 2 dan mendapat SBT tokenId 2
      await contract.connect(voter2).castVote(2);
      expect(await contract.ownerOf(2)).to.equal(voter2.address);
      expect(await contract.totalVotes()).to.equal(2);

      // Admin menutup pemilu (Phase.Ended)
      await expect(contract.connect(admin).setPhase(2))
        .to.emit(contract, "PhaseChanged")
        .withArgs(1, 2);

      const candidates = await contract.getAllCandidates();
      expect(candidates[0].voteCount).to.equal(1);
      expect(candidates[1].voteCount).to.equal(1);
    });
  });

  describe("3. Simulasi Mitigasi Serangan & Validasi Keamanan", function () {
    it("menolak mulai Voting jika paslon kurang dari 2", async function () {
      const { contract, admin } = await deployFixture();
      await contract.connect(admin).addCandidate("Paslon Tunggal", "Visi");

      await expect(
        contract.connect(admin).setPhase(1)
      ).to.be.revertedWithCustomError(contract, "InsufficientCandidates");
    });

    it("menolak transisi fase mundur atau melompat", async function () {
      const { contract, admin } = await deployFixture();
      await expect(
        contract.connect(admin).setPhase(2)
      ).to.be.revertedWithCustomError(contract, "InvalidPhaseTransition");
    });

    it("menolak double-registration dengan wallet sama atau NIM hash sama", async function () {
      const { contract, verifier, voter1, voter1AltWallet } =
        await deployFixture();
      const nimHash = hashNim("202401001");

      await contract.connect(verifier).registerVoter(voter1.address, nimHash);

      await expect(
        contract
          .connect(verifier)
          .registerVoter(voter1.address, hashNim("202409999"))
      ).to.be.revertedWithCustomError(contract, "WalletAlreadyRegistered");

      await expect(
        contract
          .connect(verifier)
          .registerVoter(voter1AltWallet.address, nimHash)
      ).to.be.revertedWithCustomError(contract, "NimAlreadyRegistered");
    });

    it("menolak double-voting dengan wallet yang sama", async function () {
      const { contract, admin, verifier, voter1 } = await deployFixture();
      await contract.connect(admin).addCandidate("Paslon 01", "Visi 1");
      await contract.connect(admin).addCandidate("Paslon 02", "Visi 2");
      await contract
        .connect(verifier)
        .registerVoter(voter1.address, hashNim("202401001"));
      await contract.connect(admin).setPhase(1);

      await contract.connect(voter1).castVote(1);

      await expect(
        contract.connect(voter1).castVote(2)
      ).to.be.revertedWithCustomError(contract, "AlreadyVotedWallet");
    });

    it("menolak pemilih yang tidak terdaftar di DPT (Sybil attack)", async function () {
      const { contract, admin, attacker } = await deployFixture();
      await contract.connect(admin).addCandidate("Paslon 01", "Visi 1");
      await contract.connect(admin).addCandidate("Paslon 02", "Visi 2");
      await contract.connect(admin).setPhase(1);

      await expect(
        contract.connect(attacker).castVote(1)
      ).to.be.revertedWithCustomError(contract, "NotRegisteredVoter");
    });

    it("menolak voting di luar fase Voting (Registration atau Ended)", async function () {
      const { contract, admin, verifier, voter1 } = await deployFixture();
      await contract.connect(admin).addCandidate("Paslon 01", "Visi 1");
      await contract.connect(admin).addCandidate("Paslon 02", "Visi 2");
      await contract
        .connect(verifier)
        .registerVoter(voter1.address, hashNim("202401001"));

      // Saat fase Registration
      await expect(
        contract.connect(voter1).castVote(1)
      ).to.be.revertedWithCustomError(contract, "InvalidPhase");

      // Masuk fase Voting lalu Ended
      await contract.connect(admin).setPhase(1);
      await contract.connect(admin).setPhase(2);

      await expect(
        contract.connect(voter1).castVote(1)
      ).to.be.revertedWithCustomError(contract, "InvalidPhase");
    });

    it("menolak transfer Soulbound Token (SBT) antar-wallet", async function () {
      const { contract, admin, verifier, voter1, attacker } =
        await deployFixture();
      await contract.connect(admin).addCandidate("Paslon 01", "Visi 1");
      await contract.connect(admin).addCandidate("Paslon 02", "Visi 2");
      await contract
        .connect(verifier)
        .registerVoter(voter1.address, hashNim("202401001"));
      await contract.connect(admin).setPhase(1);

      await contract.connect(voter1).castVote(1);

      await expect(
        contract
          .connect(voter1)
          .transferFrom(voter1.address, attacker.address, 1)
      ).to.be.revertedWithCustomError(
        contract,
        "SoulboundTokenNonTransferable"
      );
    });

    it("menolak pemilihan ID kandidat yang tidak valid", async function () {
      const { contract, admin, verifier, voter1 } = await deployFixture();
      await contract.connect(admin).addCandidate("Paslon 01", "Visi 1");
      await contract.connect(admin).addCandidate("Paslon 02", "Visi 2");
      await contract
        .connect(verifier)
        .registerVoter(voter1.address, hashNim("202401001"));
      await contract.connect(admin).setPhase(1);

      await expect(
        contract.connect(voter1).castVote(99)
      ).to.be.revertedWithCustomError(contract, "InvalidCandidate");
    });
  });

  describe("4. Multi-Periode Pemilu (currentRound)", function () {
    it("memulai periode baru setelah Ended sambil mengarsipkan ringkasan periode sebelumnya", async function () {
      const { contract, admin, verifier, voter1 } = await deployFixture();
      await contract.connect(admin).addCandidate("Paslon 01", "Visi 1");
      await contract.connect(admin).addCandidate("Paslon 02", "Visi 2");
      await contract
        .connect(verifier)
        .registerVoter(voter1.address, hashNim("202401001"));
      await contract.connect(admin).setPhase(1);
      await contract.connect(voter1).castVote(1);
      await contract.connect(admin).setPhase(2);

      // Mulai periode baru dengan mempertahankan kandidat (voteCount direset ke 0)
      await expect(contract.connect(admin).startNewElection("", true))
        .to.emit(contract, "NewElectionStarted")
        .withArgs(2, ELECTION_TITLE);

      expect(await contract.currentRound()).to.equal(2);
      expect(await contract.currentPhase()).to.equal(0);
      expect(await contract.totalVotes()).to.equal(0);
      expect(await contract.totalRegisteredVoters()).to.equal(0);
      expect(await contract.candidateCount()).to.equal(2);
      expect(await contract.isRegisteredWallet(voter1.address)).to.be.false;

      // Arsip periode 1 tetap tersimpan
      const round1 = await contract.roundSummaries(1);
      expect(round1.totalVotes).to.equal(1);
      expect(round1.totalRegisteredVoters).to.equal(1);

      // Voter bisa mendaftar & memilih lagi di periode 2
      await contract
        .connect(verifier)
        .registerVoter(voter1.address, hashNim("202401001"));
      await contract.connect(admin).setPhase(1);
      await contract.connect(voter1).castVote(2);
      expect(await contract.totalVotes()).to.equal(1);
    });
  });
});
