/**
 * VoteChain BEM - Voter Registration Component
 * Verifier DPT interface for registering eligible voters on-chain
 */

import React, { useState, useEffect, useCallback } from 'react';
import { isAddress } from 'ethers';
import { useContract } from '@hooks/useContract';
import { PHASES, PHASE_NAMES } from '@lib/constants';
import { hashNim, parseContractError, shortenAddress } from '@utils/formatters';

export default function VoterRegistration() {
  const { contract } = useContract();
  const [walletAddress, setWalletAddress] = useState('');
  const [nim, setNim] = useState('');
  const [currentPhase, setCurrentPhase] = useState(null);
  const [totalRegistered, setTotalRegistered] = useState(0);
  const [recentVoters, setRecentVoters] = useState([]);
  const [checkAddress, setCheckAddress] = useState('');
  const [checkResult, setCheckResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [txLoading, setTxLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchStatus = useCallback(async () => {
    if (!contract) return;
    setLoading(true);
    try {
      const [phase, total] = await Promise.all([
        contract.currentPhase(),
        contract.totalRegisteredVoters(),
      ]);
      setCurrentPhase(Number(phase));
      setTotalRegistered(Number(total));

      const events = await contract.queryFilter(contract.filters.VoterRegistered(), 0, 'latest');
      const parsed = events
        .map((ev) => ({
          wallet: ev.args.wallet,
          nimHash: ev.args.nimHash,
          verifier: ev.args.verifier,
          blockNumber: ev.blockNumber,
        }))
        .reverse();
      setRecentVoters(parsed);
    } catch (err) {
      console.error('Error fetching DPT status:', err);
    } finally {
      setLoading(false);
    }
  }, [contract]);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!isAddress(walletAddress)) {
      setError('Alamat wallet Ethereum tidak valid.');
      return;
    }
    if (!nim.trim()) {
      setError('NIM mahasiswa wajib diisi.');
      return;
    }

    setTxLoading(true);
    try {
      const nimHash = hashNim(nim);
      const tx = await contract.registerVoter(walletAddress.trim(), nimHash);
      await tx.wait();

      setSuccess(
        `Pemilih ${shortenAddress(walletAddress)} (NIM: ${nim.trim()}) berhasil didaftarkan ke DPT!`
      );
      setWalletAddress('');
      setNim('');
      await fetchStatus();
    } catch (err) {
      console.error('Register voter error:', err);
      setError(parseContractError(err, 'Gagal mendaftarkan pemilih.'));
    } finally {
      setTxLoading(false);
    }
  };

  const handleCheckStatus = async (e) => {
    e.preventDefault();
    if (!isAddress(checkAddress) || !contract) {
      setCheckResult({ error: 'Alamat wallet tidak valid.' });
      return;
    }
    try {
      const [registered, voted] = await Promise.all([
        contract.isRegisteredWallet(checkAddress.trim()),
        contract.hasVotedWallet(checkAddress.trim()),
      ]);
      setCheckResult({ address: checkAddress.trim(), registered, voted });
    } catch (err) {
      setCheckResult({ error: parseContractError(err, 'Gagal memeriksa status.') });
    }
  };

  const isRegistrationPhase = currentPhase === PHASES.REGISTRATION;
  const nimHashPreview = nim.trim() ? hashNim(nim) : '';

  return (
    <div className="space-y-6">
      {/* Status Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card">
          <p className="text-sm text-pradita-gray-600">Total Pemilih Terdaftar (DPT)</p>
          <p className="text-3xl font-bold text-pradita-navy mt-1">
            {loading ? '...' : totalRegistered}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-pradita-gray-600">Fase Pemilu Saat Ini</p>
          <p className="text-2xl font-bold text-pradita-navy mt-1">
            {currentPhase !== null ? PHASE_NAMES[currentPhase] : '...'}
          </p>
        </div>
      </div>

      {currentPhase !== null && !isRegistrationPhase && (
        <div className="alert-warning">
          ⚠️ Pendaftaran DPT hanya dapat dilakukan pada fase <strong>Pendaftaran</strong>. Fase saat ini adalah <strong>{PHASE_NAMES[currentPhase]}</strong>.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Registration Form */}
        <div className="card">
          <h2 className="text-2xl font-bold text-pradita-navy mb-2">
            Registrasi Pemilih (DPT)
          </h2>
          <p className="text-sm text-pradita-gray-600 mb-6">
            Daftarkan alamat wallet mahasiswa dan hash NIM ke blockchain. NIM akan di-hash secara otomatis menggunakan Keccak-256.
          </p>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-pradita-gray-700 mb-2">
                Alamat Wallet Mahasiswa
              </label>
              <input
                type="text"
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
                placeholder="0x..."
                className="input-field font-mono text-sm"
                disabled={txLoading || !isRegistrationPhase}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-pradita-gray-700 mb-2">
                NIM Mahasiswa
              </label>
              <input
                type="text"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                placeholder="Contoh: 202401001"
                className="input-field"
                disabled={txLoading || !isRegistrationPhase}
              />
            </div>

            {nimHashPreview && (
              <div className="bg-pradita-gray-50 p-3 rounded-lg border border-pradita-gray-200">
                <p className="text-xs font-medium text-pradita-gray-500 mb-1">
                  Preview NIM Hash (On-Chain Privacy):
                </p>
                <p className="text-xs font-mono text-pradita-navy break-all">
                  {nimHashPreview}
                </p>
              </div>
            )}

            {error && <div className="alert-error text-sm">{error}</div>}
            {success && <div className="alert-success text-sm">{success}</div>}

            <button
              type="submit"
              disabled={txLoading || !isRegistrationPhase}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {txLoading ? '⏳ Memproses Transaksi...' : '📝 Daftarkan Pemilih ke DPT'}
            </button>
          </form>
        </div>

        {/* Status Checker + Recent Voters */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-xl font-bold text-pradita-navy mb-3">
              Cek Status DPT
            </h3>
            <form onSubmit={handleCheckStatus} className="flex space-x-2">
              <input
                type="text"
                value={checkAddress}
                onChange={(e) => setCheckAddress(e.target.value)}
                placeholder="Masukkan alamat wallet 0x..."
                className="input-field font-mono text-sm flex-1"
              />
              <button type="submit" className="btn-secondary whitespace-nowrap">
                Cek
              </button>
            </form>

            {checkResult && (
              <div className="mt-4">
                {checkResult.error ? (
                  <div className="alert-error text-sm">{checkResult.error}</div>
                ) : (
                  <div className="p-3 bg-pradita-gray-50 rounded-lg border border-pradita-gray-200 text-sm space-y-1">
                    <p className="font-mono text-xs text-pradita-gray-600">
                      {checkResult.address}
                    </p>
                    <p>
                      Status DPT:{' '}
                      <span className={checkResult.registered ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
                        {checkResult.registered ? '✅ Terdaftar' : '❌ Belum Terdaftar'}
                      </span>
                    </p>
                    <p>
                      Status Memilih:{' '}
                      <span className={checkResult.voted ? 'text-blue-600 font-bold' : 'text-pradita-gray-700'}>
                        {checkResult.voted ? '🗳️ Sudah Memilih' : '⏳ Belum Memilih'}
                      </span>
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-pradita-navy">
                Riwayat Registrasi DPT ({recentVoters.length})
              </h3>
              <button
                onClick={fetchStatus}
                className="text-sm text-pradita-navy hover:underline"
              >
                🔄 Refresh
              </button>
            </div>

            {recentVoters.length === 0 ? (
              <p className="text-sm text-pradita-gray-500 text-center py-4">
                Belum ada pemilih yang didaftarkan.
              </p>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {recentVoters.map((v, idx) => (
                  <div
                    key={`${v.wallet}-${idx}`}
                    className="p-3 bg-pradita-gray-50 rounded-lg border border-pradita-gray-200 flex justify-between items-center text-sm"
                  >
                    <div>
                      <p className="font-mono font-medium text-pradita-navy">
                        {shortenAddress(v.wallet, 6)}
                      </p>
                      <p className="text-xs font-mono text-pradita-gray-500">
                        NIM Hash: {shortenAddress(v.nimHash, 6)}
                      </p>
                    </div>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                      Terdaftar
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
