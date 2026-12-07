/**
 * VoteChain BEM - Admin Dashboard Page
 * Complete admin interface for managing election
 * Author: Nicolas Julian Kurnia P
 */

import React from 'react';
import { useRoleCheck } from '@hooks/useRoleCheck';
import CandidateManager from '@components/admin/CandidateManager';
import PhaseController from '@components/admin/PhaseController';
import VerifierManager from '@components/admin/VerifierManager';

export default function AdminDashboard() {
  const { isAdmin, loading } = useRoleCheck();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-pradita-gray-500">Memuat...</div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="card max-w-md mx-auto text-center">
        <div className="text-6xl mb-4">🚫</div>
        <h2 className="text-2xl font-bold text-pradita-navy mb-2">
          Akses Ditolak
        </h2>
        <p className="text-pradita-gray-600">
          Halaman ini hanya dapat diakses oleh Admin KPU.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl text-[#FBF7DF] tracking-wide uppercase mb-2">
          Dashboard Admin KPU
        </h1>
        <p className="text-gray-400">
          Kelola kandidat, fase pemilihan, dan verifier DPT
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <PhaseController />
          <VerifierManager />
        </div>

        <div>
          <CandidateManager />
        </div>
      </div>
    </div>
  );
}
