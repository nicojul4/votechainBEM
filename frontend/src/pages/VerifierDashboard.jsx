/**
 * VoteChain BEM - Verifier DPT Dashboard Page
 */

import React from 'react';
import { useRoleCheck } from '@hooks/useRoleCheck';
import { useWallet } from '@hooks/useWallet';
import VoterRegistration from '@components/verifier/VoterRegistration';

export default function VerifierDashboard() {
  const { isConnected } = useWallet();
  const { isVerifier, loading } = useRoleCheck();

  if (!isConnected) {
    return (
      <div className="card max-w-md mx-auto text-center">
        <div className="text-6xl mb-4">🔗</div>
        <h2 className="text-2xl font-bold text-pradita-navy mb-2">
          Wallet Belum Terhubung
        </h2>
        <p className="text-pradita-gray-600">
          Silakan hubungkan wallet MetaMask dengan akun Verifier DPT terlebih dahulu.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-pradita-gray-500">Memuat...</div>
      </div>
    );
  }

  if (!isVerifier) {
    return (
      <div className="card max-w-md mx-auto text-center">
        <div className="text-6xl mb-4">🚫</div>
        <h2 className="text-2xl font-bold text-pradita-navy mb-2">
          Akses Ditolak
        </h2>
        <p className="text-pradita-gray-600">
          Halaman ini hanya dapat diakses oleh Verifier DPT atau Admin KPU.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-4xl text-[#FBF7DF] tracking-wide uppercase mb-2">
          Dashboard Verifier DPT
        </h1>
        <p className="text-gray-400">
          Verifikasi mahasiswa dan daftarkan Daftar Pemilih Tetap (DPT) ke blockchain
        </p>
      </div>

      <VoterRegistration />
    </div>
  );
}
