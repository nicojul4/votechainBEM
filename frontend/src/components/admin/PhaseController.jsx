/**
 * VoteChain BEM - Phase Controller Component
 * Admin interface for managing election phases
 * Author: Bentley Arshavin
 */

import React, { useState, useEffect } from 'react';
import { useContract } from '@hooks/useContract';
import { PHASES, PHASE_NAMES } from '@lib/constants';

export default function PhaseController() {
  const { contract } = useContract();
  const [currentPhase, setCurrentPhase] = useState(null);
  const [candidateCount, setCandidateCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [txLoading, setTxLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchPhase = async () => {
    if (!contract) return;
    
    setLoading(true);
    try {
      const phase = await contract.currentPhase();
      setCurrentPhase(Number(phase));
      
      const candidates = await contract.getAllCandidates();
      setCandidateCount(candidates.length);
    } catch (err) {
      console.error('Error fetching phase:', err);
      setError('Gagal memuat status pemilihan');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhase();
    
    if (contract) {
      const handlePhaseChanged = (_previousPhase, newPhase) => {
        setCurrentPhase(Number(newPhase));
        setSuccess(`Fase berhasil diubah menjadi: ${PHASE_NAMES[Number(newPhase)]}`);
      };

      contract.on('PhaseChanged', handlePhaseChanged);

      return () => {
        contract.off('PhaseChanged', handlePhaseChanged);
      };
    }
  }, [contract]);

  const handlePhaseTransition = async (newPhase) => {
    setTxLoading(true);
    setError('');
    setSuccess('');

    try {
      let tx;
      
      if (newPhase === PHASES.VOTING) {
        if (candidateCount < 2) {
          throw new Error('Minimal 2 kandidat diperlukan untuk memulai pemilihan');
        }
        tx = await contract.setPhase(PHASES.VOTING);
      } else if (newPhase === PHASES.ENDED) {
        tx = await contract.setPhase(PHASES.ENDED);
      }
      
      await tx.wait();
      await fetchPhase();
    } catch (err) {
      console.error('Phase transition error:', err);
      setError(err.reason || err.message || 'Gagal mengubah fase pemilihan');
    } finally {
      setTxLoading(false);
    }
  };

  const getPhaseColor = (phase) => {
    switch (phase) {
      case PHASES.REGISTRATION: return 'bg-blue-500';
      case PHASES.VOTING: return 'bg-green-500';
      case PHASES.ENDED: return 'bg-gray-500';
      default: return 'bg-gray-300';
    }
  };

  if (loading) {
    return <div className="card">Memuat...</div>;
  }

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-pradita-navy mb-6">
        Kontrol Fase Pemilihan
      </h2>

      <div className="mb-6">
        <p className="text-sm text-pradita-gray-600 mb-2">Status Saat Ini:</p>
        <div className={`${getPhaseColor(currentPhase)} text-white px-6 py-3 rounded-lg inline-block`}>
          <span className="text-lg font-bold">
            {currentPhase !== null ? PHASE_NAMES[currentPhase] : 'Loading...'}
          </span>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex items-center space-x-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            currentPhase === PHASES.REGISTRATION ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-600'
          }`}>
            1
          </div>
          <div>
            <h3 className="font-bold text-pradita-navy">Pendaftaran</h3>
            <p className="text-sm text-pradita-gray-600">
              Admin menambahkan kandidat, Verifier mendaftarkan pemilih
            </p>
          </div>
        </div>

        <div className="ml-5 border-l-2 border-pradita-gray-300 h-8" />

        <div className="flex items-center space-x-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            currentPhase === PHASES.VOTING ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
          }`}>
            2
          </div>
          <div>
            <h3 className="font-bold text-pradita-navy">Pemilihan Aktif</h3>
            <p className="text-sm text-pradita-gray-600">
              Pemilih dapat memberikan suara ({candidateCount} kandidat)
            </p>
          </div>
        </div>

        <div className="ml-5 border-l-2 border-pradita-gray-300 h-8" />

        <div className="flex items-center space-x-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            currentPhase === PHASES.ENDED ? 'bg-gray-500 text-white' : 'bg-gray-300 text-gray-600'
          }`}>
            3
          </div>
          <div>
            <h3 className="font-bold text-pradita-navy">Selesai</h3>
            <p className="text-sm text-pradita-gray-600">
              Hasil final tersedia
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {currentPhase === PHASES.REGISTRATION && (
          <button
            onClick={() => handlePhaseTransition(PHASES.VOTING)}
            disabled={txLoading || candidateCount < 2}
            className="btn-primary w-full disabled:opacity-50"
          >
            {txLoading ? '⏳ Memproses...' : '▶️ Mulai Pemilihan'}
          </button>
        )}

        {currentPhase === PHASES.VOTING && (
          <button
            onClick={() => handlePhaseTransition(PHASES.ENDED)}
            disabled={txLoading}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg w-full disabled:opacity-50 transition-colors"
          >
            {txLoading ? '⏳ Memproses...' : '⏹️ Tutup Pemilihan'}
          </button>
        )}

        {currentPhase === PHASES.ENDED && (
          <div className="alert-info text-center">
            Pemilihan telah selesai.
          </div>
        )}

        {candidateCount < 2 && currentPhase === PHASES.REGISTRATION && (
          <div className="alert-warning text-sm">
            ⚠️ Minimal 2 kandidat diperlukan
          </div>
        )}
      </div>

      {error && <div className="alert-error mt-4">{error}</div>}
      {success && <div className="alert-success mt-4">{success}</div>}
    </div>
  );
}
