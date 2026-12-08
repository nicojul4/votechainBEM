/**
 * VoteChain BEM - Public Live Results Component
 * Real-time election results & turnout dashboard (accessible without wallet connection)
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { useContract } from '@hooks/useContract';
import { PHASES, PHASE_NAMES } from '@lib/constants';
import { calculatePercentage } from '@utils/formatters';

const BAR_COLORS = ['#002147', '#FFB81C', '#10B981', '#3B82F6', '#8B5CF6'];

export default function LiveResults() {
  const { contract, readOnlyContract } = useContract();
  const activeContract = contract || readOnlyContract;

  const [electionTitle, setElectionTitle] = useState('VoteChain BEM');
  const [currentPhase, setCurrentPhase] = useState(null);
  const [totalRegistered, setTotalRegistered] = useState(0);
  const [totalVotes, setTotalVotes] = useState(0);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchResults = useCallback(async () => {
    if (!activeContract) {
      setError('Tidak dapat terhubung ke smart contract.');
      setLoading(false);
      return;
    }

    try {
      const [title, phase, registered, votes, candidateData] = await Promise.all([
        activeContract.electionTitle(),
        activeContract.currentPhase(),
        activeContract.totalRegisteredVoters(),
        activeContract.totalVotes(),
        activeContract.getAllCandidates(),
      ]);

      setElectionTitle(title);
      setCurrentPhase(Number(phase));
      setTotalRegistered(Number(registered));
      setTotalVotes(Number(votes));
      setCandidates(
        candidateData.map((c) => ({
          id: Number(c.id),
          name: c.name,
          visionMission: c.visionMission,
          voteCount: Number(c.voteCount),
        }))
      );
      setError('');
    } catch (err) {
      console.error('Error fetching live results:', err);
      setError('Gagal memuat hasil pemilihan. Pastikan Hardhat node aktif dan contract sudah di-deploy.');
    } finally {
      setLoading(false);
    }
  }, [activeContract]);

  useEffect(() => {
    fetchResults();

    if (!activeContract) return;

    const handleUpdate = () => {
      fetchResults();
    };

    activeContract.on('VoteCast', handleUpdate);
    activeContract.on('PhaseChanged', handleUpdate);
    activeContract.on('CandidateAdded', handleUpdate);
    activeContract.on('VoterRegistered', handleUpdate);
    activeContract.on('NewElectionStarted', handleUpdate);

    return () => {
      activeContract.off('VoteCast', handleUpdate);
      activeContract.off('PhaseChanged', handleUpdate);
      activeContract.off('CandidateAdded', handleUpdate);
      activeContract.off('VoterRegistered', handleUpdate);
      activeContract.off('NewElectionStarted', handleUpdate);
    };
  }, [activeContract, fetchResults]);

  const turnoutPercentage = calculatePercentage(totalVotes, totalRegistered, 1);
  const maxVotes = candidates.reduce((max, c) => Math.max(max, c.voteCount), 0);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-pradita-gray-500">Memuat hasil pemilihan...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card max-w-xl mx-auto text-center space-y-4">
        <div className="alert-error">{error}</div>
        <button onClick={fetchResults} className="btn-primary">
          🔄 Coba Lagi
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="card bg-pradita-navy text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">{electionTitle}</h2>
          <p className="text-sm text-pradita-gray-200 mt-1">
            Pemantauan perolehan suara langsung dari Smart Contract
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <span
            className={`px-4 py-1.5 rounded-full text-sm font-bold ${
              currentPhase === PHASES.VOTING
                ? 'bg-green-500 text-white'
                : currentPhase === PHASES.ENDED
                ? 'bg-pradita-gold text-pradita-navy'
                : 'bg-blue-500 text-white'
            }`}
          >
            Fase: {currentPhase !== null ? PHASE_NAMES[currentPhase] : '-'}
          </span>
          <button
            onClick={fetchResults}
            className="bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg text-sm transition-colors"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <p className="text-sm text-pradita-gray-600">Total Pemilih Terdaftar (DPT)</p>
          <p className="text-3xl font-bold text-pradita-navy mt-1">{totalRegistered}</p>
        </div>
        <div className="card">
          <p className="text-sm text-pradita-gray-600">Total Suara Masuk</p>
          <p className="text-3xl font-bold text-pradita-navy mt-1">{totalVotes}</p>
        </div>
        <div className="card">
          <p className="text-sm text-pradita-gray-600">Tingkat Partisipasi (Turnout)</p>
          <p className="text-3xl font-bold text-green-600 mt-1">{turnoutPercentage}%</p>
        </div>
      </div>

      {candidates.length === 0 ? (
        <div className="card text-center py-8 text-pradita-gray-500">
          Belum ada pasangan calon yang terdaftar.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Candidate Cards */}
          <div className="space-y-4">
            {candidates.map((candidate, index) => {
              const pct = calculatePercentage(candidate.voteCount, totalVotes, 1);
              const isLeading = maxVotes > 0 && candidate.voteCount === maxVotes;

              return (
                <div
                  key={candidate.id}
                  className={`card ${
                    isLeading ? 'border-2 border-pradita-gold' : ''
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-xs font-bold text-pradita-gold uppercase">
                        Paslon #{candidate.id}
                      </span>
                      <h3 className="text-lg font-bold text-pradita-navy">
                        {candidate.name}
                      </h3>
                    </div>
                    {isLeading && (
                      <span className="bg-pradita-gold text-pradita-navy text-xs font-bold px-2.5 py-1 rounded-full">
                        {currentPhase === PHASES.ENDED ? '🏆 Pemenang' : '🔥 Memimpin'}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-pradita-gray-600 mb-4 line-clamp-2">
                    {candidate.visionMission}
                  </p>

                  <div className="flex justify-between items-end mb-1">
                    <span className="text-2xl font-bold text-pradita-navy">
                      {candidate.voteCount} <span className="text-sm font-normal text-pradita-gray-500">suara</span>
                    </span>
                    <span className="text-lg font-bold text-pradita-navy">{pct}%</span>
                  </div>

                  <div className="w-full bg-pradita-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: BAR_COLORS[index % BAR_COLORS.length],
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Chart */}
          <div className="card flex flex-col">
            <h3 className="text-xl font-bold text-pradita-navy mb-4">
              Grafik Perolehan Suara
            </h3>
            <div className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={candidates} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="voteCount" name="Jumlah Suara" radius={[6, 6, 0, 0]}>
                    {candidates.map((entry, idx) => (
                      <Cell key={`cell-${entry.id}`} fill={BAR_COLORS[idx % BAR_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
