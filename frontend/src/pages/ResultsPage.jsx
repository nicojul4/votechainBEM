/**
 * VoteChain BEM - Public Live Results Page
 */

import React from 'react';
import LiveResults from '@components/public/LiveResults';

export default function ResultsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-4xl text-[#FBF7DF] tracking-wide uppercase mb-2">
          Hasil Pemilihan Real-time
        </h1>
        <p className="text-gray-400">
          Transparansi publik perolehan suara langsung dari jaringan blockchain
        </p>
      </div>

      <LiveResults />
    </div>
  );
}
