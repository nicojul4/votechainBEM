import React from 'react';
import { Link } from 'react-router-dom';
import { APP_INFO } from '@lib/constants';
import Reveal from '@components/common/Reveal';

const FEATURES = [
  {
    icon: '🔒',
    title: 'Transparan & Imutabel',
    desc: 'Setiap suara dan perubahan fase tercatat permanen di Ethereum Smart Contract sehingga dapat diaudit publik kapan saja.',
    tag: '01 / ON-CHAIN',
  },
  {
    icon: '🛡️',
    title: 'Anti-Double Voting',
    desc: 'Kombinasi validasi Wallet + Keccak-256 NIM Hash mencegah pemilih ganda maupun serangan Sybil secara kriptografis.',
    tag: '02 / SECURITY',
  },
  {
    icon: '🏅',
    title: 'Soulbound Proof-of-Vote',
    desc: 'Setiap pemilih otomatis menerima token ERC-721 non-transferable (VPOW) sebagai bukti partisipasi yang sah.',
    tag: '03 / SBT TOKEN',
  },
];

const STEPS = [
  '1. Admin KPU menambahkan pasangan calon & Verifier DPT mendaftarkan pemilih',
  '2. Mahasiswa menghubungkan wallet MetaMask yang terdaftar di DPT',
  '3. Pemilih memberikan suara secara aman di Bilik Suara terenkripsi',
  '4. Soulbound Token tercetak otomatis & hasil tampil secara Real-time',
];

const TEAM = [
  { role: 'Lead Developer & Smart Contract', name: 'Nicolas Julian Kurnia P' },
  { role: 'Blockchain & Web3 Integration', name: 'Bentley Arshavin' },
  { role: 'Verifier & Analytics System', name: 'Mark Justin Gunawan' },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Subtle Blended Campus Background (Khusus Beranda) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <img
          src="/pradita-bg.jpg"
          alt=""
          className="w-full h-full object-cover opacity-[0.14] grayscale-[25%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E0E13]/65 via-[#0E0E13]/85 to-[#0E0E13]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto space-y-24 py-4">
      {/* Hero Section */}
      <Reveal>
        <section className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-[#14141D] to-[#0E0E13] px-6 pt-14 pb-0 md:pt-20 overflow-hidden">
          {/* Animated Clouds Background */}
          <img
            src="/cloud-1.png"
            alt=""
            aria-hidden="true"
            className="animate-cloud-1 pointer-events-none select-none absolute -top-10 -left-16 w-[420px] md:w-[540px] opacity-60 mix-blend-screen"
          />
          <img
            src="/cloud-2.png"
            alt=""
            aria-hidden="true"
            className="animate-cloud-2 pointer-events-none select-none absolute -top-6 -right-16 w-[420px] md:w-[560px] opacity-55 mix-blend-screen"
          />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-pradita-gold/10 blur-3xl rounded-full pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end text-center lg:text-left">
            {/* Left Headline + CTAs */}
            <div className="lg:col-span-4 pb-6 lg:pb-14">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-pradita-gold border border-pradita-gold/30 bg-pradita-gold/10 px-3 py-1 rounded-full mb-4">
                <img src="/logo-bem.png" alt="BEM" className="w-4 h-4 object-contain" />
                {APP_INFO.university}
              </span>
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-[#FBF7DF] uppercase leading-[0.95] mb-6">
                Unlock The Future Of
              </h2>
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                <Link
                  to="/vote"
                  className="btn-primary px-6 py-3 text-sm sm:text-base hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(255,184,28,0.25)]"
                >
                  🗳️ Masuk Bilik Suara
                </Link>
                <Link
                  to="/results"
                  className="btn-outline px-6 py-3 text-sm sm:text-base hover:-translate-y-0.5"
                >
                  📊 Hasil Real-time
                </Link>
              </div>
            </div>

            {/* Center 2 Monkeys */}
            <div className="lg:col-span-4 flex items-end justify-center relative min-h-[260px] sm:min-h-[320px] order-last lg:order-none">
              <img
                src="/monkey-1.png"
                alt="VoteChain Mascot 1"
                className="animate-float-slow w-44 sm:w-52 md:w-56 object-contain relative z-10 -mr-10 drop-shadow-[0_10px_30px_rgba(0,0,0,0.75)]"
              />
              <img
                src="/monkey-2.png"
                alt="VoteChain Mascot 2"
                className="animate-float-slow-delayed w-36 sm:w-44 md:w-48 object-contain relative z-0 drop-shadow-[0_10px_30px_rgba(0,0,0,0.75)]"
              />
            </div>

            {/* Right Headline + Description */}
            <div className="lg:col-span-4 lg:text-right pb-4 lg:pb-14">
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-pradita-gold uppercase leading-[0.95] mb-4">
                Campus Democracy
              </h2>
              <p className="text-sm sm:text-base text-gray-300 max-w-md mx-auto lg:ml-auto lg:mr-0">
                Sistem pemilihan umum BEM berbasis blockchain yang transparan, aman, anti-double voting, dan real-time.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* About / Keunggulan Section */}
      <section className="space-y-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl text-[#FBF7DF] uppercase">
                Tentang VoteChain
              </h2>
              <p className="text-gray-400 mt-2 max-w-xl text-sm sm:text-base">
                Dirancang khusus untuk menjamin integritas suara mahasiswa melalui teknologi Ethereum Smart Contract dan Soulbound Token.
              </p>
            </div>
            <Link
              to="/results"
              className="btn-secondary self-start md:self-auto text-sm hover:-translate-y-0.5"
            >
              Audit Hasil Publik →
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 100}>
              <div className="card h-full hover:border-pradita-gold/60 hover:-translate-y-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-5">
                    <span className="text-4xl">{item.icon}</span>
                    <span className="text-[11px] font-mono tracking-wider text-pradita-gold bg-pradita-gold/10 px-2.5 py-1 rounded">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-[#FBF7DF] uppercase mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Staggered Workflow Section (Framer "Why Choose Us" style) */}
      <section className="space-y-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display text-4xl sm:text-5xl text-[#FBF7DF] uppercase">
              Cara Kerja Sistem
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 max-w-xs">
              Alur terstruktur dari registrasi DPT hingga penerbitan bukti pilih Soulbound Token.
            </p>
          </div>
        </Reveal>

        <div className="space-y-4">
          {STEPS.map((step, idx) => (
            <Reveal key={step} delay={idx * 110} direction="left">
              <div
                className="flex items-center gap-4 group"
                style={{ paddingLeft: `${idx * 4}%` }}
              >
                <div className="bg-[#181822] border border-white/10 px-5 py-4 rounded-lg w-full md:w-2/3 lg:w-1/2 shrink-0 group-hover:border-pradita-gold/60 group-hover:translate-x-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <span className="font-display text-lg sm:text-xl text-[#FBF7DF] tracking-wide">
                    {step}
                  </span>
                </div>
                <div className="hidden sm:flex items-center flex-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FBF7DF] group-hover:bg-pradita-gold transition-colors shrink-0" />
                  <div className="h-[2px] bg-[#FBF7DF]/50 group-hover:bg-pradita-gold/70 transition-colors w-full" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team Section (Framer Vertical Editorial Cards style) */}
      <Reveal>
        <section className="rounded-2xl bg-[#FBF7DF] text-[#0E0E13] p-6 sm:p-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
            <h2 className="font-display text-4xl sm:text-5xl uppercase">Team</h2>
            <p className="text-sm text-gray-700 max-w-sm">
              Tim pengembang di balik arsitektur Smart Contract, integrasi Web3, dan antarmuka VoteChain BEM Pradita University.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TEAM.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 100}>
                <div className="bg-[#14141A] text-[#FBF7DF] rounded-xl p-6 min-h-[260px] flex flex-col justify-between border border-black/10 hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <div className="flex items-center space-x-2 text-xs text-gray-300">
                    <span className="w-2 h-2 bg-pradita-gold rounded-sm inline-block" />
                    <span>{member.role}</span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl text-[#FBF7DF] tracking-wide leading-tight mt-8">
                    {member.name}
                  </h3>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>
      </div>
    </div>
  );
}
