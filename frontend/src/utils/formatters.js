/**
 * VoteChain BEM - Utility Formatters
 * Functions for formatting addresses, wei, timestamps, etc.
 * Author: Mark Justin Gunawan
 */

import { formatEther, formatUnits, solidityPackedKeccak256 } from 'ethers';

export const NIM_SALT = 'pradita-bem-2026-salt';

export function hashNim(nim) {
  return solidityPackedKeccak256(['string', 'string'], [nim.trim(), NIM_SALT]);
}

export function parseContractError(err, fallback = 'Transaksi gagal') {
  const msg = err?.reason || err?.shortMessage || err?.message || '';
  if (msg.includes('WalletAlreadyRegistered')) return 'Wallet ini sudah terdaftar di DPT.';
  if (msg.includes('NimAlreadyRegistered')) return 'NIM ini sudah terdaftar dengan wallet lain.';
  if (msg.includes('NotRegisteredVoter')) return 'Wallet Anda belum terdaftar di DPT.';
  if (msg.includes('AlreadyVotedWallet') || msg.includes('AlreadyVotedNim')) return 'Anda sudah menggunakan hak suara Anda.';
  if (msg.includes('InvalidPhase')) return 'Aksi tidak diizinkan pada fase pemilu saat ini.';
  if (msg.includes('InsufficientCandidates')) return 'Minimal 2 pasangan calon diperlukan untuk memulai pemilihan.';
  if (msg.includes('InvalidCandidate')) return 'Kandidat tidak valid.';
  if (msg.includes('AccessControlUnauthorizedAccount')) return 'Akun Anda tidak memiliki izin untuk aksi ini.';
  if (msg.includes('user rejected') || err?.code === 'ACTION_REJECTED') return 'Transaksi dibatalkan oleh pengguna.';
  return err?.reason || err?.shortMessage || err?.message || fallback;
}

export function shortenAddress(address, chars = 4) {
  if (!address) return '';
  return `${address.substring(0, chars + 2)}...${address.substring(42 - chars)}`;
}

export function formatWeiToEther(wei, decimals = 4) {
  if (!wei) return '0';
  return parseFloat(formatEther(wei)).toFixed(decimals);
}

export function formatWeiToGwei(wei) {
  if (!wei) return '0';
  return formatUnits(wei, 'gwei');
}

export function formatTimestamp(timestamp) {
  if (!timestamp) return '';
  const date = new Date(Number(timestamp) * 1000);
  return date.toLocaleString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatBlockNumber(blockNumber) {
  if (!blockNumber) return '';
  return Number(blockNumber).toLocaleString('id-ID');
}

export function calculatePercentage(value, total, decimals = 2) {
  if (!total || total === 0) return 0;
  return ((value / total) * 100).toFixed(decimals);
}

export function formatTxHash(hash, chars = 6) {
  if (!hash) return '';
  return `${hash.substring(0, chars + 2)}...${hash.substring(66 - chars)}`;
}

export function getEtherscanUrl(txHash, network = 'sepolia') {
  if (network === 'localhost') return '#';
  return `https://${network}.etherscan.io/tx/${txHash}`;
}

export function getNetworkName(chainId) {
  switch (chainId) {
    case 31337:
    case 1337:
      return 'Localhost';
    case 11155111:
      return 'Sepolia';
    default:
      return 'Unknown';
  }
}
