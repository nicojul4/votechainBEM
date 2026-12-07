/**
 * VoteChain BEM - Voting Booth Component
 * Allows registered voters to cast their vote and receive a Proof-of-Vote SBT
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useContract } from '@hooks/useContract';
import { useWallet } from '@hooks/useWallet';
import { PHASES, PHASE_NAMES } from '@lib/constants';
import { parseContractError } from '@utils/formatters';
import ProofOfVote from './ProofOfVote';

export default function VotingBooth() {
  const { contract } = useContract();
  const { account } = useWallet();

  const [electionTitle, setElectionTitle] = useState('');
  const [currentPhase, setCurrentPhase] = useState(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);
  const [tokenId, setTokenId] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [lastTxHash, setLastTxHash] = useState('');
  const [loading, setLoading] = useState(true);
  const [txLoading, setTxLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchVoterState = useCallback(async () => {
    if (!contract || !account) return;
    setLoading(true);
    setError('');
    try {
      const [title, phase, registered, voted, token, candidateData] = await Promise.all([
        contract.electionTitle(),
        contract.currentPhase(),
        contract.isRegisteredWallet(account),
        contract.hasVotedWallet(account),
        contract.voterTokenId(account),
        contract.getAllCandidates(),
      ]);

      setElectionTitle(title);
      setCurrentPhase(Number(phase));
      setIsRegistered(registered);
      setHasVoted(voted);
      setTokenId(Number(token));
      setCandidates(
        candidateData.map((c) => ({
          id: Number(c.id),
          name: c.name,
          visionMission: c.visionMission,
        }))
      );
    } catch (err) {
      console.error('Error loading voting booth:', err);
      setError('Gagal memuat data bilik suara dari blockchain.');
    } finally {
      setLoading(false);
    }
  }, [contract, account]);

  useEffect(() => {
    fetchVoterState();
  }, [fetchVoterState]);

  const handleConfirmVote = async () => {
    if (!selectedCandidate || !contract) return;
    setTxLoading(true);
    setError('');

    try {
      const tx = await contract.castVote(selectedCandidate.id);
      const receipt = await tx.wait();
      setLastTxHash(receipt.hash);
      setSelectedCandidate(null);
      await fetchVoterState();
    } catch (err) {
      console.error('Cast vote error:', err);
      setError(parseContractError(err, 'Gagal mengirim suara.'));
    } finally {
      setTxLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-pradita-gray-500">Memuat bilik suara...</div>
      </div>
    );
  }

  if (hasVoted) {
    return (
      <div className="space-y-6">
        <div className="alert-success max-w-xl mx-auto text-center">
          ✅ Terima kasih! Suara Anda telah tercatat secara permanen di blockchain.
        </div>
        <ProofOfVote tokenId={tokenId} account={account} txHash={lastTxHash} />
      </div>
    );
  }

  if (currentPhase === PHASES.REGISTRATION) {
    return (
      <div className="card max-w-xl mx-auto text-center space-y-4">
        <div className="text-5xl">⏳</div>
        <h2 className="text-2xl font-bold text-pradita-navy">
          Pemungutan Suara Belum Dimulai
        </h2>
        <p className="text-pradita-gray-600">
          Saat ini pemilu masih berada pada fase <strong>{PHASE_NAMES[currentPhase]}</strong>.
        </p>
        <div className={isRegistered ? 'alert-success' : 'alert-warning'}>
          {isRegistered
            ? '✅ Wallet Anda sudah terdaftar di DPT. Silakan tunggu Admin KPU memulai fase Pemilihan.'
            : '⚠️ Wallet Anda belum terdaftar di DPT. Hubungi Verifier DPT untuk mendaftarkan NIM dan wallet Anda.'}
        </div>
      </div>
    );
  }

  if (currentPhase === PHASES.ENDED) {
    return (
      <div className="card max-w-xl mx-auto text-center space-y-4">
        <div className="text-5xl">🏁</div>
        <h2 className="text-2xl font-bold text-pradita-navy">Pemilu Telah Selesai</h2>
        <p className="text-pradita-gray-600">
          Masa pemungutan suara telah berakhir. Anda dapat melihat hasil resmi di halaman Hasil Real-time.
        </p>
        <Link to="/results" className="btn-primary inline-block">
          📊 Lihat Hasil Akhir
        </Link>
      </div>
    );
  }

  if (!isRegistered) {
    return (
      <div className="card max-w-xl mx-auto text-center space-y-4">
        <div className="text-5xl">🚫</div>
        <h2 className="text-2xl font-bold text-pradita-navy">
          Tidak Terdaftar di DPT
        </h2>
        <p className="text-pradita-gray-600">
          Alamat wallet Anda belum terdaftar dalam Daftar Pemilih Tetap (DPT), sehingga tidak dapat memberikan suara.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="card bg-pradita-navy text-white">
        <h2 className="text-2xl font-bold">{electionTitle}</h2>
        <p className="text-sm text-pradita-gold mt-1">
          Pilih satu pasangan calon di bawah ini. Pilihan Anda bersifat final dan tidak dapat diubah.
        </p>
      </div>

      {error && <div className="alert-error">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {candidates.map((candidate) => (
          <div
            key={candidate.id}
            className="card flex flex-col justify-between hover:border-pradita-navy transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="bg-pradita-gold text-pradita-navy font-bold px-3 py-1 rounded-full text-sm">
                  Kandidat #{candidate.id}
                </span>
              </div>
              <h3 className="text-xl font-bold text-pradita-navy mb-2">
                {candidate.name}
              </h3>
              <p className="text-sm text-pradita-gray-600 whitespace-pre-line mb-6">
                {candidate.visionMission}
              </p>
            </div>

            <button
              onClick={() => setSelectedCandidate(candidate)}
              disabled={txLoading}
              className="btn-primary w-full disabled:opacity-50"
            >
              🗳️ Pilih Paslon #{candidate.id}
            </button>
          </div>
        ))}
      </div>

      {/* Confirmation Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="card max-w-md w-full space-y-4">
            <h3 className="text-xl font-bold text-pradita-navy">
              Konfirmasi Pilihan Anda
            </h3>
            <p className="text-sm text-pradita-gray-600">
              Anda akan memberikan suara untuk:
            </p>
            <div className="p-4 bg-pradita-gray-50 rounded-lg border border-pradita-gray-200">
              <p className="text-xs font-bold text-pradita-gold uppercase">
                Kandidat #{selectedCandidate.id}
              </p>
              <p className="text-lg font-bold text-pradita-navy">
                {selectedCandidate.name}
              </p>
            </div>
            <p className="text-xs text-red-600">
              ⚠️ Setelah dikonfirmasi di MetaMask, suara tidak dapat diubah dan Anda akan menerima Soulbound Token (VPOW).
            </p>
            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => setSelectedCandidate(null)}
                disabled={txLoading}
                className="flex-1 py-2 px-4 border border-pradita-gray-300 rounded-lg text-pradita-gray-700 hover:bg-pradita-gray-100"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmVote}
                disabled={txLoading}
                className="btn-primary flex-1 disabled:opacity-50"
              >
                {txLoading ? '⏳ Memproses...' : '✅ Konfirmasi & Vote'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
