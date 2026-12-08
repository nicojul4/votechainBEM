/**
 * VoteChain BEM - Candidate Manager Component
 * Admin interface for adding and viewing candidates
 * Author: Nicolas Julian Kurnia P
 */

import React, { useState, useEffect } from 'react';
import { useContract } from '@hooks/useContract';

export default function CandidateManager() {
  const { contract } = useContract();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [txLoading, setTxLoading] = useState(false);
  
  const [name, setName] = useState('');
  const [visionMission, setVisionMission] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchCandidates = async () => {
    if (!contract) return;
    
    setLoading(true);
    try {
      const candidateData = await contract.getAllCandidates();
      
      const formatted = candidateData.map((c) => ({
        id: Number(c.id),
        name: c.name,
        visionMission: c.visionMission,
        voteCount: Number(c.voteCount),
      }));
      
      setCandidates(formatted);
    } catch (err) {
      console.error('Error fetching candidates:', err);
      setError('Gagal memuat data kandidat');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCandidates();

    if (contract) {
      const handleRefresh = () => {
        fetchCandidates();
      };
      contract.on('NewElectionStarted', handleRefresh);
      contract.on('VoteCast', handleRefresh);
      return () => {
        contract.off('NewElectionStarted', handleRefresh);
        contract.off('VoteCast', handleRefresh);
      };
    }
  }, [contract]);

  const handleAddCandidate = async (e) => {
    e.preventDefault();
    
    if (!name || !visionMission) {
      setError('Nama dan Visi-Misi wajib diisi');
      return;
    }

    setTxLoading(true);
    setError('');
    setSuccess('');

    try {
      const tx = await contract.addCandidate(name, visionMission);
      await tx.wait();
      
      setSuccess(`Kandidat "${name}" berhasil ditambahkan!`);
      setName('');
      setVisionMission('');
      fetchCandidates();
    } catch (err) {
      console.error('Error adding candidate:', err);
      setError(err.reason || err.message || 'Gagal menambahkan kandidat');
    } finally {
      setTxLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="text-2xl font-bold text-pradita-navy mb-4">
          Tambah Kandidat
        </h2>
        
        <form onSubmit={handleAddCandidate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-pradita-gray-700 mb-2">
              Nama Kandidat
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Paslon 03 - Eka & Fajar"
              className="input-field"
              disabled={txLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-pradita-gray-700 mb-2">
              Visi & Misi
            </label>
            <textarea
              value={visionMission}
              onChange={(e) => setVisionMission(e.target.value)}
              placeholder="Tuliskan visi dan misi kandidat..."
              rows={4}
              className="input-field"
              disabled={txLoading}
            />
          </div>

          {error && <div className="alert-error">{error}</div>}
          {success && <div className="alert-success">{success}</div>}

          <button
            type="submit"
            disabled={txLoading}
            className="btn-primary w-full disabled:opacity-50"
          >
            {txLoading ? '⏳ Memproses Transaksi...' : '➕ Tambah Kandidat'}
          </button>
        </form>
      </div>

      <div className="card">
        <h2 className="text-2xl font-bold text-pradita-navy mb-4">
          Daftar Kandidat ({candidates.length})
        </h2>

        {loading ? (
          <p className="text-pradita-gray-500">Memuat data...</p>
        ) : candidates.length === 0 ? (
          <p className="text-pradita-gray-500">Belum ada kandidat.</p>
        ) : (
          <div className="space-y-4">
            {candidates.map((candidate) => (
              <div
                key={candidate.id}
                className="border border-pradita-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-pradita-navy">
                      #{candidate.id + 1} - {candidate.name}
                    </h3>
                    <p className="text-sm text-pradita-gray-600 mt-2">
                      {candidate.visionMission}
                    </p>
                  </div>
                  <div className="ml-4 text-right">
                    <p className="text-2xl font-bold text-pradita-gold">
                      {candidate.voteCount}
                    </p>
                    <p className="text-xs text-pradita-gray-500">votes</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
