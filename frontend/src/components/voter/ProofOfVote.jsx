/**
 * VoteChain BEM - Proof-of-Vote Soulbound Token (SBT) Display
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { shortenAddress } from '@utils/formatters';

export default function ProofOfVote({ tokenId, account, txHash }) {
  return (
    <div className="max-w-xl mx-auto">
      <div className="card border-2 border-pradita-gold bg-gradient-to-br from-pradita-navy to-blue-950 text-white shadow-xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <span className="inline-block bg-pradita-gold text-pradita-navy text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
              Soulbound Token (ERC-721)
            </span>
            <h2 className="text-2xl font-bold">Proof-of-Vote (VPOW)</h2>
            <p className="text-sm text-pradita-gray-200">
              Bukti Partisipasi Pemilu Raya BEM Pradita University
            </p>
          </div>
          <div className="text-4xl">🏅</div>
        </div>

        <div className="bg-white/10 rounded-lg p-4 space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-sm text-pradita-gray-200">Token ID</span>
            <span className="font-mono font-bold text-pradita-gold text-lg">
              #{tokenId}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-pradita-gray-200">Pemilik (Voter)</span>
            <span className="font-mono text-sm">{shortenAddress(account, 6)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-pradita-gray-200">Status Transfer</span>
            <span className="text-xs bg-red-500/20 border border-red-400 text-red-200 px-2 py-0.5 rounded">
              🔒 Non-Transferable (Soulbound)
            </span>
          </div>
          {txHash && (
            <div className="pt-2 border-t border-white/10">
              <p className="text-xs text-pradita-gray-300 mb-1">Transaction Hash:</p>
              <p className="font-mono text-xs break-all text-pradita-gold">{txHash}</p>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to="/results"
            className="btn-secondary text-center flex-1 font-bold"
          >
            📊 Lihat Hasil Real-time
          </Link>
        </div>
      </div>
    </div>
  );
}
