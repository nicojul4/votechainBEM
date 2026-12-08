/**
 * VoteChain BEM - Sticky Glassmorphic Header & Navigation
 * Author: Nicolas Julian Kurnia P
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useWallet } from '@hooks/useWallet';
import { useRoleCheck } from '@hooks/useRoleCheck';
import { shortenAddress, getNetworkName } from '@utils/formatters';
import { APP_INFO, ROLE_NAMES, ROLES } from '@lib/constants';
import contractInfo from '@lib/contractInfo.json';

const NAV_ITEMS = [
  { to: '/', label: 'Beranda' },
  { to: '/vote', label: 'Bilik Suara' },
  { to: '/results', label: 'Hasil Real-time' },
  { to: '/verifier', label: 'Verifier DPT' },
  { to: '/admin', label: 'Admin KPU' },
];

export default function Header() {
  const location = useLocation();
  const { account, isConnected, isConnecting, connect, disconnect, switchNetwork, chainId, error } = useWallet();
  const { isAdmin, isVerifier, isVoter, loading } = useRoleCheck();
  const targetChainId = contractInfo.chainId || 31337;

  const getRoleName = () => {
    if (loading) return 'Loading...';
    if (isAdmin) return ROLE_NAMES[ROLES.DEFAULT_ADMIN_ROLE];
    if (isVerifier) return ROLE_NAMES[ROLES.VERIFIER_ROLE];
    if (isVoter) return ROLE_NAMES.VOTER;
    return ROLE_NAMES.NONE;
  };

  const getRoleBadgeColor = () => {
    if (isAdmin) return 'bg-red-500/20 text-red-300 border border-red-500/40';
    if (isVerifier) return 'bg-blue-500/20 text-blue-300 border border-blue-500/40';
    if (isVoter) return 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40';
    return 'bg-white/10 text-gray-300 border border-white/15';
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0E0E13]/80 backdrop-blur-md border-b border-white/10 text-white">
      <div className="container mx-auto px-4 py-3">
        <div className="flex flex-wrap justify-between items-center gap-4">
          {/* Brand */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center p-1 shadow-sm group-hover:scale-105 transition-transform">
              <img
                src="/logo-bem.png"
                alt="Logo BEM Pradita University"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 className="font-display text-xl tracking-wide text-[#FBF7DF] leading-none">
                {APP_INFO.name}
              </h1>
              <p className="text-[11px] text-pradita-gold tracking-wider uppercase mt-0.5">
                {APP_INFO.university}
              </p>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {NAV_ITEMS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#FBF7DF]/15 text-[#FBF7DF]'
                      : 'text-gray-300 hover:text-[#FBF7DF] hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Wallet Controls */}
          <div className="flex items-center space-x-2.5">
            {isConnected ? (
              <>
                {chainId !== targetChainId ? (
                  <button
                    onClick={() => switchNetwork(targetChainId)}
                    className="bg-yellow-400 hover:bg-yellow-300 text-[#0E0E13] px-3 py-1.5 rounded-lg text-xs font-bold transition-colors animate-pulse"
                    title={`Klik untuk pindah otomatis ke jaringan ${targetChainId === 11155111 ? 'Sepolia' : 'Localhost'}`}
                  >
                    ⚠️ Ganti ke {targetChainId === 11155111 ? 'Sepolia' : 'Localhost'}
                  </button>
                ) : (
                  <div className="hidden sm:flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-xs text-gray-200">{getNetworkName(chainId)}</span>
                  </div>
                )}

                <div className={`${getRoleBadgeColor()} px-3 py-1.5 rounded-lg text-xs font-semibold`}>
                  {getRoleName()}
                </div>

                <div className="hidden md:block bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                  <p className="text-xs font-mono text-[#FBF7DF]">{shortenAddress(account)}</p>
                </div>

                <button
                  onClick={disconnect}
                  className="bg-red-500/20 hover:bg-red-500 text-red-200 hover:text-white border border-red-500/40 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                >
                  Disconnect
                </button>
              </>
            ) : (
              <button
                onClick={connect}
                disabled={isConnecting}
                className="bg-[#FBF7DF] hover:bg-pradita-gold text-[#0E0E13] px-4 py-2 rounded-lg text-sm font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isConnecting ? 'Connecting...' : 'Connect Wallet'}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Nav */}
        <nav className="flex lg:hidden flex-wrap gap-2 mt-3 pt-3 border-t border-white/10">
          {NAV_ITEMS.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#FBF7DF] text-[#0E0E13] font-bold'
                    : 'bg-white/5 text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {error && (
          <div className="mt-2 text-xs text-red-300 bg-red-500/10 border border-red-500/30 px-3 py-2 rounded-lg">
            ⚠️ {error}
          </div>
        )}
      </div>
    </header>
  );
}
