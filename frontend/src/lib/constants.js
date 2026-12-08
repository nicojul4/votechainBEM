/**
 * VoteChain BEM - Constants & Configuration
 * Team: Nicolas Julian Kurnia P, Bentley Arshavin, Mark Justin Gunawan
 */

// RBAC Role Definitions (keccak256 hashes from smart contract)
export const ROLES = {
  DEFAULT_ADMIN_ROLE: '0x0000000000000000000000000000000000000000000000000000000000000000',
  VERIFIER_ROLE: '0xc331be3454caa4435342d2ce4f8c17a2d8c2e18b1a4f034dadc75af0e5a84e54', // keccak256("VERIFIER_ROLE")
};

// Role Display Names
export const ROLE_NAMES = {
  [ROLES.DEFAULT_ADMIN_ROLE]: 'Admin KPU',
  [ROLES.VERIFIER_ROLE]: 'Verifier DPT',
  VOTER: 'Pemilih',
  NONE: 'Publik',
};

// Election Phases
export const PHASES = {
  REGISTRATION: 0,
  VOTING: 1,
  ENDED: 2,
};

export const PHASE_NAMES = {
  [PHASES.REGISTRATION]: 'Pendaftaran',
  [PHASES.VOTING]: 'Pemilihan',
  [PHASES.ENDED]: 'Selesai',
};

// Pradita Brand Colors
export const COLORS = {
  primary: '#002147',
  secondary: '#FFB81C',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
};

// Network Configuration
export const NETWORKS = {
  localhost: {
    chainId: '0x7a69', // 31337
    chainName: 'Localhost 8545',
    rpcUrl: 'http://127.0.0.1:8545',
    blockExplorer: null,
  },
  sepolia: {
    chainId: '0xaa36a7', // 11155111
    chainName: 'Sepolia Testnet',
    rpcUrl: import.meta.env.VITE_SEPOLIA_RPC_URL || 'https://ethereum-sepolia-rpc.publicnode.com',
    blockExplorer: 'https://sepolia.etherscan.io',
  },
};

// Application Info
export const APP_INFO = {
  name: import.meta.env.VITE_APP_NAME || 'VoteChain BEM',
  version: import.meta.env.VITE_APP_VERSION || '1.0.0',
  university: import.meta.env.VITE_UNIVERSITY_NAME || 'Pradita University',
};

// Team Members
export const TEAM_MEMBERS = [
  'Nicolas Julian Kurnia P',
  'Bentley Arshavin',
  'Mark Justin Gunawan',
];
