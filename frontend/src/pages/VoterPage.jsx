/**
 * VoteChain BEM - Voter Booth Page
 */

import React from 'react';
import { useWallet } from '@hooks/useWallet';
import VotingBooth from '@components/voter/VotingBooth';

export default function VoterPage() {
  const { isConnected, connect, isConnecting } = useWallet();

  if (!isConnected) {
    return (
      <div className="card max-w-md mx-auto text-center space-y-4">
        <div className="text-6xl">🗳️</div>
        <h2 className="text-2xl font-bold text-pradita-navy">
          Bilik Suara Elektronik
        </h2>
        <p className="text-pradita-gray-600">
          Hubungkan wallet MetaMask Anda yang sudah terdaftar di DPT untuk memberikan suara.
        </p>
        <button
          onClick={connect}
          disabled={isConnecting}
          className="btn-primary w-full disabled:opacity-50"
        >
          {isConnecting ? 'Menghubungkan...' : '🔗 Connect MetaMask'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-4xl text-[#FBF7DF] tracking-wide uppercase mb-2">
          Bilik Suara
        </h1>
        <p className="text-gray-400">
          Gunakan hak suara Anda secara aman, rahasia, dan terverifikasi di blockchain
        </p>
      </div>

      <VotingBooth />
    </div>
  );
}
