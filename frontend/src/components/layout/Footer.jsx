import React from 'react';
import { Link } from 'react-router-dom';
import { APP_INFO, TEAM_MEMBERS } from '@lib/constants';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#0A0A0F] text-white border-t border-white/10 mt-16 overflow-hidden">
      {/* Running Text Marquee */}
      <div className="border-b border-white/10 py-6 bg-[#0E0E13] overflow-hidden select-none">
        <div className="animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center whitespace-nowrap">
              <h2 className="font-display text-5xl sm:text-7xl md:text-8xl text-[#FBF7DF] tracking-wide uppercase mx-6">
                VoteChain BEM Pradita
              </h2>
              <span className="text-pradita-gold text-3xl sm:text-5xl mx-4">✦</span>
              <h2 className="font-display text-5xl sm:text-7xl md:text-8xl text-pradita-gold tracking-wide uppercase mx-6">
                Transparan • Aman • Real-Time
              </h2>
              <span className="text-[#FBF7DF] text-3xl sm:text-5xl mx-4">✦</span>
              <h2 className="font-display text-5xl sm:text-7xl md:text-8xl text-[#FBF7DF] tracking-wide uppercase mx-6">
                VoteChain BEM Pradita
              </h2>
              <span className="text-pradita-gold text-3xl sm:text-5xl mx-4">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full p-1 flex items-center justify-center">
                <img
                  src="/logo-bem.png"
                  alt="Logo BEM Pradita"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-display text-2xl text-[#FBF7DF] tracking-wide">
                {APP_INFO.name}
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Sistem E-Voting terdesentralisasi untuk Pemilihan Umum BEM {APP_INFO.university}.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-pradita-gold mb-3">
              Navigasi
            </h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/" className="hover:text-[#FBF7DF] transition-colors">Beranda</Link></li>
              <li><Link to="/vote" className="hover:text-[#FBF7DF] transition-colors">Bilik Suara</Link></li>
              <li><Link to="/results" className="hover:text-[#FBF7DF] transition-colors">Hasil Real-time</Link></li>
              <li><Link to="/verifier" className="hover:text-[#FBF7DF] transition-colors">Verifier DPT</Link></li>
              <li><Link to="/admin" className="hover:text-[#FBF7DF] transition-colors">Admin KPU</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-pradita-gold mb-3">
              Tim Pengembang
            </h3>
            <ul className="space-y-2 text-sm text-gray-300">
              {TEAM_MEMBERS.map((member) => (
                <li key={member}>{member}</li>
              ))}
            </ul>
          </div>

          <div className="flex md:justify-end">
            <button
              onClick={scrollToTop}
              className="text-sm font-medium text-[#FBF7DF] hover:text-pradita-gold border border-white/15 hover:border-pradita-gold px-4 py-2 rounded-lg transition-colors"
            >
              Back to Top ↑
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} {APP_INFO.name} — {APP_INFO.university}. Powered by Ethereum Smart Contract &amp; Soulbound Proof-of-Vote.
        </div>
      </div>
    </footer>
  );
}
