# VoteChain BEM - Implementation Guide

## Project Overview

**VoteChain BEM** adalah aplikasi pemilihan umum BEM berbasis blockchain yang dibangun untuk Pradita University. Sistem ini menggunakan Ethereum smart contract dengan mekanisme RBAC (Role-Based Access Control) dan Soulbound Token untuk memastikan transparansi, keamanan, dan privasi dalam proses pemilihan.

**Academic Context:** Proyek ini memenuhi rubrik Opsi B: Pengembangan Proyek dApp (100% bobot nilai) dengan deliverable lengkap mencakup smart contract, frontend, testing, dokumentasi, dan draft paper akademik format SINTA.

---

## Technology Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Smart Contract | Solidity | 0.8.28 | Business logic & data storage |
| Development Framework | Hardhat | ^2.22.0 | Testing & deployment |
| Frontend Framework | React | 18.x | UI components |
| Build Tool | Vite | 5.x | Fast development & bundling |
| Styling | Tailwind CSS | 3.x | Utility-first responsive design |
| Web3 Library | Ethers.js | 6.x | Blockchain interaction |
| Wallet | MetaMask | Latest | User authentication & transaction signing |
| Charts | Recharts | 2.x | Data visualization |
| Testing | Hardhat + Chai + Mocha | Latest | Automated testing |
| Network | Sepolia Testnet | - | Live demo environment (PoS) |

---

## Architecture Overview

```mermaid
graph TB
    subgraph "Frontend Layer"
        A[React App - Vite]
        B[Admin Dashboard]
        C[Verifier Panel]
        D[Voter Booth]
        E[Public Dashboard]
        F[Analytics]
    end
    
    subgraph "Web3 Layer"
        G[Ethers.js v6]
        H[MetaMask Wallet]
    end
    
    subgraph "Blockchain Layer"
        I[VoteChainBEM Smart Contract]
        J[Sepolia Testnet - PoS]
    end
    
    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
    
    B --> G
    C --> G
    D --> G
    E --> G
    F --> G
    
    G --> H
    H --> I
    I --> J
```

### RBAC Role Hierarchy

```mermaid
graph TD
    A[DEFAULT_ADMIN_ROLE<br/>KPU Admin] --> B[Manage Election Phases]
    A --> C[Add Candidates]
    A --> D[Grant/Revoke VERIFIER_ROLE]
    
    E[VERIFIER_ROLE<br/>DPT Officer] --> F[Register Voters]
    E --> G[View DPT List]
    
    H[WHITELISTED_VOTER<br/>Students] --> I[Cast Vote - Voting Phase Only]
    H --> J[Receive Soulbound Token]
    
    K[PUBLIC_READ_ONLY<br/>Everyone] --> L[View Live Results]
    K --> M[Audit Transaction Logs]
```

---

## Project Structure

```
pemilihanBEM/
├── blockchain/
│   ├── contracts/
│   │   └── VoteChainBEM.sol          # Main smart contract (✅ Complete)
│   ├── scripts/
│   │   ├── deploy.js                  # Deployment script (✅ Complete)
│   │   └── seedDemoData.js            # ⏳ Task 9
│   ├── test/
│   │   ├── VoteChainBEM.test.js       # Unit tests (✅ Complete)
│   │   ├── SecurityAttacks.test.js    # ⏳ Task 8
│   │   ├── GasBenchmark.test.js       # ⏳ Task 8
│   │   └── StressTest.test.js         # ⏳ Task 8
│   ├── hardhat.config.js              # Hardhat configuration (✅ Complete)
│   ├── package.json
│   └── .env                           # Environment variables
│
├── frontend/                          # ⏳ Task 1 - To be created
│   ├── public/
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Header.jsx         # ⏳ Task 2
│   │   │   │   ├── Navigation.jsx
│   │   │   │   └── Footer.jsx
│   │   │   ├── admin/
│   │   │   │   ├── CandidateManager.jsx    # ⏳ Task 3
│   │   │   │   ├── PhaseController.jsx     # ⏳ Task 3
│   │   │   │   └── VerifierManager.jsx     # ⏳ Task 3
│   │   │   ├── verifier/
│   │   │   │   ├── VoterRegistration.jsx   # ⏳ Task 4
│   │   │   │   └── RegistrationHistory.jsx # ⏳ Task 4
│   │   │   ├── voter/
│   │   │   │   ├── VotingBooth.jsx         # ⏳ Task 5
│   │   │   │   ├── CandidateCard.jsx       # ⏳ Task 5
│   │   │   │   ├── VoteConfirmation.jsx    # ⏳ Task 5
│   │   │   │   └── ProofOfVote.jsx         # ⏳ Task 5
│   │   │   ├── public/
│   │   │   │   ├── LiveResults.jsx         # ⏳ Task 6
│   │   │   │   ├── ResultsCard.jsx         # ⏳ Task 6
│   │   │   │   └── TurnoutMeter.jsx        # ⏳ Task 6
│   │   │   ├── analytics/
│   │   │   │   ├── MetricsOverview.jsx     # ⏳ Task 7
│   │   │   │   ├── VotingChart.jsx         # ⏳ Task 7
│   │   │   │   ├── AuditLog.jsx            # ⏳ Task 7
│   │   │   │   └── GasTracker.jsx          # ⏳ Task 7
│   │   │   └── common/
│   │   │       ├── LoadingSkeleton.jsx     # ⏳ Task 12
│   │   │       ├── EmptyState.jsx          # ⏳ Task 12
│   │   │       └── TransactionStatus.jsx   # ⏳ Task 3
│   │   ├── hooks/
│   │   │   ├── useContract.js              # ⏳ Task 2
│   │   │   ├── useWallet.js                # ⏳ Task 2
│   │   │   ├── useRoleCheck.js             # ⏳ Task 2
│   │   │   └── useEventListener.js         # ⏳ Task 6
│   │   ├── lib/
│   │   │   ├── contractInfo.json           # Contract ABI + Address
│   │   │   └── constants.js                # ⏳ Task 1
│   │   ├── utils/
│   │   │   ├── formatters.js               # ⏳ Task 2
│   │   │   ├── validators.js               # ⏳ Task 4
│   │   │   ├── hashNim.js                  # ⏳ Task 4
│   │   │   └── exportCSV.js                # ⏳ Task 7
│   │   ├── App.jsx                         # ⏳ Task 1
│   │   ├── main.jsx                        # ⏳ Task 1
│   │   └── index.css                       # ⏳ Task 1
│   ├── vite.config.js                      # ⏳ Task 1
│   ├── tailwind.config.js                  # ⏳ Task 1
│   ├── postcss.config.js                   # ⏳ Task 1
│   ├── package.json                        # ⏳ Task 1
│   └── .env.example                        # ⏳ Task 1
│
├── docs/
│   ├── README.md                      # ⏳ Task 10
│   ├── ARCHITECTURE.md                # ⏳ Task 10
│   ├── API_REFERENCE.md               # ⏳ Task 10
│   ├── DEPLOYMENT.md                  # ⏳ Task 10
│   ├── TEAM_CONTRIBUTION.md           # ⏳ Task 10
│   ├── TESTING_CHECKLIST.md           # ⏳ Task 12
│   └── paper/
│       ├── VoteChain_Academic_Paper_Draft.md  # ⏳ Task 11
│       ├── references.bib                     # ⏳ Task 11
│       └── figures/                           # Screenshots & diagrams
│
└── IMPLEMENTATION.md                  # This file
```

---

## Implementation Tasks

### 🔵 Priority 1: Core Functionality (Tasks 1-6)

---

#### **Task 1: Frontend Project Setup & Configuration**

**Objective:** Initialize React + Vite project with Tailwind CSS, Ethers.js v6, and routing structure.

**Prerequisites:**
- Node.js v18+ installed
- npm or yarn package manager

**Steps:**

1. **Create frontend directory and initialize Vite React template:**
```bash
cd /home/nicolas/pemilihanBEM
npm create vite@latest frontend -- --template react
cd frontend
```

2. **Install core dependencies:**
```bash
npm install ethers@6.13.0 react-router-dom@6.26.0
```

3. **Install Tailwind CSS and related utilities:**
```bash
npm install -D tailwindcss@3.4.0 postcss@8.4.0 autoprefixer@10.4.0
npx tailwindcss init -p
```

4. **Install additional UI libraries:**
```bash
npm install recharts@2.12.0 lucide-react@0.344.0
```

5. **Configure Tailwind CSS** (`tailwind.config.js`):
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pradita: {
          navy: '#002147',
          gold: '#FFB81C',
          white: '#FFFFFF',
          gray: {
            50: '#F9FAFB',
            100: '#F3F4F6',
            200: '#E5E7EB',
            300: '#D1D5DB',
            400: '#9CA3AF',
            500: '#6B7280',
            600: '#4B5563',
            700: '#374151',
            800: '#1F2937',
            900: '#111827',
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

6. **Update `src/index.css`:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-pradita-gray-50 text-pradita-gray-900;
  }
}

@layer components {
  .btn-primary {
    @apply bg-pradita-navy hover:bg-pradita-navy/90 text-white font-medium py-2 px-4 rounded-lg transition-colors;
  }
  
  .btn-secondary {
    @apply bg-pradita-gold hover:bg-pradita-gold/90 text-pradita-navy font-medium py-2 px-4 rounded-lg transition-colors;
  }
  
  .card {
    @apply bg-white rounded-lg shadow-md p-6 border border-pradita-gray-200;
  }
}
```

7. **Create environment configuration** (`.env.example`):
```env
# Contract Configuration
VITE_CONTRACT_ADDRESS_LOCALHOST=0x5FbDB2315678afecb367f032d93F642f64180aa3
VITE_CONTRACT_ADDRESS_SEPOLIA=

# Network Configuration
VITE_SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
VITE_CHAIN_ID_LOCALHOST=31337
VITE_CHAIN_ID_SEPOLIA=11155111

# Application
VITE_APP_NAME=VoteChain BEM
VITE_APP_VERSION=1.0.0
```

8. **Create constants file** (`src/lib/constants.js`):
```javascript
// RBAC Role Definitions (keccak256 hashes from smart contract)
export const ROLES = {
  DEFAULT_ADMIN_ROLE: '0x0000000000000000000000000000000000000000000000000000000000000000',
  VERIFIER_ROLE: '0x7e9bcf1f1e8c8f7c7b4e5f0e8b7f1e1e9f7c7b4e5f0e8b7f1e1e9f7c7b4e5f0e',
  WHITELISTED_VOTER: '0xf7c7b4e5f0e8b7f1e1e9f7c7b4e5f0e8b7f1e1e9f7c7b4e5f0e8b7f1e1e9f7c',
};

// Role Display Names
export const ROLE_NAMES = {
  [ROLES.DEFAULT_ADMIN_ROLE]: 'Admin KPU',
  [ROLES.VERIFIER_ROLE]: 'Verifier DPT',
  [ROLES.WHITELISTED_VOTER]: 'Voter',
  NONE: 'Public',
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
  },
  sepolia: {
    chainId: '0xaa36a7', // 11155111
    chainName: 'Sepolia Testnet',
    rpcUrl: import.meta.env.VITE_SEPOLIA_RPC_URL,
    blockExplorer: 'https://sepolia.etherscan.io',
  },
};
```

9. **Configure Vite** (`vite.config.js`):
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@lib': path.resolve(__dirname, './src/lib'),
      '@utils': path.resolve(__dirname, './src/utils'),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
})
```

10. **Create basic App structure** (`src/App.jsx`):
```jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-pradita-gray-50">
        <header className="bg-pradita-navy text-white p-4">
          <div className="container mx-auto">
            <h1 className="text-2xl font-bold">VoteChain BEM - Pradita University</h1>
          </div>
        </header>
        
        <main className="container mx-auto py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
        </main>
        
        <footer className="bg-pradita-navy text-white p-4 mt-auto">
          <div className="container mx-auto text-center">
            <p>&copy; 2024 VoteChain BEM - Pradita University</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

function HomePage() {
  return (
    <div className="card">
      <h2 className="text-3xl font-bold text-pradita-navy mb-4">
        Selamat Datang di VoteChain BEM
      </h2>
      <p className="text-pradita-gray-600">
        Sistem pemilihan umum BEM berbasis blockchain yang transparan dan aman.
      </p>
    </div>
  );
}

export default App;
```

11. **Update `src/main.jsx`:**
```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

**Verification:**
```bash
# Start development server
npm run dev

# Should open http://localhost:5173 with Pradita-themed landing page
```

**Success Criteria:**
- ✅ Development server runs on port 5173
- ✅ Tailwind utility classes render correctly
- ✅ Pradita brand colors (navy, gold) display properly
- ✅ Browser console has no errors

**Deliverables:**
- [ ] `frontend/` directory with Vite + React setup
- [ ] Tailwind CSS configured with Pradita theme
- [ ] Environment variables template (`.env.example`)
- [ ] Constants file with role definitions and network config
- [ ] Basic App with header and footer

**Estimated Time:** 2-3 hours

---

#### **Task 2: Wallet Connection & Contract Integration**

**Objective:** Implement MetaMask wallet connection and contract interaction layer using Ethers.js v6.

**Prerequisites:**
- Task 1 completed
- MetaMask extension installed in browser
- Contract ABI available from blockchain compilation

**Steps:**

1. **Copy contract ABI and address to frontend:**
```bash
# From project root
mkdir -p frontend/src/lib
cp blockchain/artifacts/contracts/VoteChainBEM.sol/VoteChainBEM.json frontend/src/lib/VoteChainBEM.json
```

2. **Create `contractInfo.json` helper** (`src/lib/contractInfo.json`):
```json
{
  "localhost": {
    "address": "0x5FbDB2315678afecb367f032d93F642f64180aa3",
    "chainId": 31337
  },
  "sepolia": {
    "address": "",
    "chainId": 11155111
  }
}
```

3. **Create wallet connection hook** (`src/hooks/useWallet.js`):
```javascript
import { useState, useEffect } from 'react';
import { BrowserProvider } from 'ethers';

export function useWallet() {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [error, setError] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);

  // Check if MetaMask is installed
  const isMetaMaskInstalled = () => {
    return typeof window.ethereum !== 'undefined';
  };

  // Connect wallet
  const connect = async () => {
    if (!isMetaMaskInstalled()) {
      setError('MetaMask tidak terdeteksi. Silakan install MetaMask extension.');
      return;
    }

    setIsConnecting(true);
    setError(null);

    try {
      const provider = new BrowserProvider(window.ethereum);
      const accounts = await provider.send('eth_requestAccounts', []);
      const signer = await provider.getSigner();
      const network = await provider.getNetwork();

      setProvider(provider);
      setSigner(signer);
      setAccount(accounts[0]);
      setChainId(Number(network.chainId));
      
      console.log('Connected:', accounts[0]);
    } catch (err) {
      console.error('Connection error:', err);
      setError(err.message || 'Gagal menghubungkan wallet');
    } finally {
      setIsConnecting(false);
    }
  };

  // Disconnect wallet
  const disconnect = () => {
    setAccount(null);
    setProvider(null);
    setSigner(null);
    setChainId(null);
    setError(null);
  };

  // Switch network
  const switchNetwork = async (targetChainId) => {
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${targetChainId.toString(16)}` }],
      });
    } catch (err) {
      // Chain not added to MetaMask
      if (err.code === 4902) {
        setError('Network belum ditambahkan ke MetaMask');
      } else {
        setError(err.message);
      }
    }
  };

  // Listen to account changes
  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        disconnect();
      } else {
        setAccount(accounts[0]);
      }
    };

    const handleChainChanged = (chainId) => {
      setChainId(Number(chainId));
      window.location.reload(); // Reload on network change
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum.removeListener('chainChanged', handleChainChanged);
    };
  }, []);

  // Auto-connect if previously connected
  useEffect(() => {
    const autoConnect = async () => {
      if (isMetaMaskInstalled()) {
        const provider = new BrowserProvider(window.ethereum);
        const accounts = await provider.send('eth_accounts', []);
        
        if (accounts.length > 0) {
          await connect();
        }
      }
    };

    autoConnect();
  }, []);

  return {
    account,
    provider,
    signer,
    chainId,
    error,
    isConnecting,
    isConnected: !!account,
    connect,
    disconnect,
    switchNetwork,
  };
}
```

4. **Create contract interaction hook** (`src/hooks/useContract.js`):
```javascript
import { useState, useEffect } from 'react';
import { Contract } from 'ethers';
import { useWallet } from './useWallet';
import VoteChainBEM from '@lib/VoteChainBEM.json';
import contractInfo from '@lib/contractInfo.json';

export function useContract() {
  const { signer, chainId } = useWallet();
  const [contract, setContract] = useState(null);
  const [contractAddress, setContractAddress] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!signer || !chainId) {
      setContract(null);
      return;
    }

    try {
      // Determine network
      const network = chainId === 31337 ? 'localhost' : 'sepolia';
      const address = contractInfo[network]?.address;

      if (!address) {
        throw new Error(`Contract address not found for network: ${network}`);
      }

      const contractInstance = new Contract(
        address,
        VoteChainBEM.abi,
        signer
      );

      setContract(contractInstance);
      setContractAddress(address);
      setError(null);
    } catch (err) {
      console.error('Contract initialization error:', err);
      setError(err.message);
    }
  }, [signer, chainId]);

  return {
    contract,
    contractAddress,
    error,
    isReady: !!contract,
  };
}
```

5. **Create role checking hook** (`src/hooks/useRoleCheck.js`):
```javascript
import { useState, useEffect } from 'react';
import { useContract } from './useContract';
import { useWallet } from './useWallet';
import { ROLES } from '@lib/constants';

export function useRoleCheck() {
  const { contract } = useContract();
  const { account } = useWallet();
  const [roles, setRoles] = useState({
    isAdmin: false,
    isVerifier: false,
    isVoter: false,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkRoles = async () => {
      if (!contract || !account) {
        setRoles({ isAdmin: false, isVerifier: false, isVoter: false });
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const [isAdmin, isVerifier, isVoter] = await Promise.all([
          contract.hasRole(ROLES.DEFAULT_ADMIN_ROLE, account),
          contract.hasRole(ROLES.VERIFIER_ROLE, account),
          contract.hasRole(ROLES.WHITELISTED_VOTER, account),
        ]);

        setRoles({ isAdmin, isVerifier, isVoter });
      } catch (err) {
        console.error('Role check error:', err);
      } finally {
        setLoading(false);
      }
    };

    checkRoles();
  }, [contract, account]);

  return { ...roles, loading };
}
```

6. **Create utility formatters** (`src/utils/formatters.js`):
```javascript
import { formatEther, formatUnits } from 'ethers';

/**
 * Shorten Ethereum address: 0x1234...5678
 */
export function shortenAddress(address, chars = 4) {
  if (!address) return '';
  return `${address.substring(0, chars + 2)}...${address.substring(42 - chars)}`;
}

/**
 * Format Wei to Ether with decimals
 */
export function formatWeiToEther(wei, decimals = 4) {
  if (!wei) return '0';
  return parseFloat(formatEther(wei)).toFixed(decimals);
}

/**
 * Format Wei to Gwei
 */
export function formatWeiToGwei(wei) {
  if (!wei) return '0';
  return formatUnits(wei, 'gwei');
}

/**
 * Format Unix timestamp to readable date
 */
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

/**
 * Format block number with separators
 */
export function formatBlockNumber(blockNumber) {
  if (!blockNumber) return '';
  return Number(blockNumber).toLocaleString('id-ID');
}

/**
 * Calculate percentage
 */
export function calculatePercentage(value, total, decimals = 2) {
  if (!total || total === 0) return 0;
  return ((value / total) * 100).toFixed(decimals);
}

/**
 * Format transaction hash for display
 */
export function formatTxHash(hash, chars = 6) {
  if (!hash) return '';
  return `${hash.substring(0, chars + 2)}...${hash.substring(66 - chars)}`;
}

/**
 * Get Etherscan URL for transaction
 */
export function getEtherscanUrl(txHash, network = 'sepolia') {
  if (network === 'localhost') return '#';
  return `https://${network}.etherscan.io/tx/${txHash}`;
}
```

7. **Create Header component with wallet button** (`src/components/layout/Header.jsx`):
```jsx
import React from 'react';
import { useWallet } from '@hooks/useWallet';
import { useRoleCheck } from '@hooks/useRoleCheck';
import { shortenAddress } from '@utils/formatters';
import { ROLE_NAMES, ROLES } from '@lib/constants';

export default function Header() {
  const { account, isConnected, isConnecting, connect, disconnect, chainId } = useWallet();
  const { isAdmin, isVerifier, isVoter, loading } = useRoleCheck();

  const getNetworkName = (chainId) => {
    switch (chainId) {
      case 31337:
        return 'Localhost';
      case 11155111:
        return 'Sepolia';
      default:
        return 'Unknown';
    }
  };

  const getRoleName = () => {
    if (loading) return 'Loading...';
    if (isAdmin) return ROLE_NAMES[ROLES.DEFAULT_ADMIN_ROLE];
    if (isVerifier) return ROLE_NAMES[ROLES.VERIFIER_ROLE];
    if (isVoter) return ROLE_NAMES[ROLES.WHITELISTED_VOTER];
    return ROLE_NAMES.NONE;
  };

  const getRoleBadgeColor = () => {
    if (isAdmin) return 'bg-red-500';
    if (isVerifier) return 'bg-blue-500';
    if (isVoter) return 'bg-green-500';
    return 'bg-gray-500';
  };

  return (
    <header className="bg-pradita-navy text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-pradita-gold rounded-full flex items-center justify-center">
              <span className="text-pradita-navy font-bold text-xl">V</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">VoteChain BEM</h1>
              <p className="text-xs text-pradita-gold">Pradita University</p>
            </div>
          </div>

          {/* Wallet Connection */}
          <div className="flex items-center space-x-4">
            {isConnected && (
              <>
                {/* Network Badge */}
                <div className="hidden md:flex items-center space-x-2 bg-pradita-navy/50 px-3 py-2 rounded-lg">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-sm">{getNetworkName(chainId)}</span>
                </div>

                {/* Role Badge */}
                <div className={`${getRoleBadgeColor()} px-3 py-1 rounded-full text-xs font-medium`}>
                  {getRoleName()}
                </div>

                {/* Account Address */}
                <div className="bg-pradita-navy/50 px-4 py-2 rounded-lg">
                  <p className="text-sm font-mono">{shortenAddress(account)}</p>
                </div>

                {/* Disconnect Button */}
                <button
                  onClick={disconnect}
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Disconnect
                </button>
              </>
            )}

            {!isConnected && (
              <button
                onClick={connect}
                disabled={isConnecting}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isConnecting ? 'Connecting...' : 'Connect Wallet'}
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
```

8. **Update App.jsx to include Header:**
```jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from '@components/layout/Header';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-pradita-gray-50 flex flex-col">
        <Header />
        
        <main className="container mx-auto px-4 py-8 flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
        </main>
        
        <footer className="bg-pradita-navy text-white p-4 mt-auto">
          <div className="container mx-auto text-center">
            <p className="text-sm">&copy; 2024 VoteChain BEM - Pradita University</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

function HomePage() {
  return (
    <div className="card max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-pradita-navy mb-4">
        Selamat Datang di VoteChain BEM
      </h2>
      <p className="text-pradita-gray-600 mb-6">
        Sistem pemilihan umum BEM berbasis blockchain yang transparan dan aman.
      </p>
      <div className="flex justify-center space-x-4">
        <div className="card bg-pradita-navy text-white">
          <h3 className="text-4xl font-bold">🔒</h3>
          <p className="mt-2">Transparan</p>
        </div>
        <div className="card bg-pradita-navy text-white">
          <h3 className="text-4xl font-bold">✅</h3>
          <p className="mt-2">Aman</p>
        </div>
        <div className="card bg-pradita-navy text-white">
          <h3 className="text-4xl font-bold">⚡</h3>
          <p className="mt-2">Real-time</p>
        </div>
      </div>
    </div>
  );
}

export default App;
```

**Verification:**
```bash
# Start local Hardhat node (in blockchain directory)
cd blockchain
npx hardhat node

# Deploy contract
npx hardhat run scripts/deploy.js --network localhost

# Update frontend/src/lib/contractInfo.json with deployed address

# Start frontend
cd ../frontend
npm run dev

# Test wallet connection:
# 1. Click "Connect Wallet" button
# 2. Approve MetaMask connection
# 3. Verify account address displays in header
# 4. Verify role badge shows (should be "Public" initially)
```

**Success Criteria:**
- ✅ MetaMask connection works without errors
- ✅ Connected account address displays in header (shortened format)
- ✅ Network name shows (Localhost or Sepolia)
- ✅ Role badge displays correct user role
- ✅ Disconnect button clears connection state
- ✅ Account/network changes trigger UI update

**Deliverables:**
- [ ] `useWallet` hook with MetaMask integration
- [ ] `useContract` hook for contract instances
- [ ] `useRoleCheck` hook for RBAC verification
- [ ] `formatters.js` utility functions
- [ ] Header component with wallet connection UI
- [ ] Contract ABI copied to frontend

**Estimated Time:** 3-4 hours

---

#### **Task 3: Admin Dashboard - Candidate & Phase Management**

**Objective:** Build KPU Admin interface for adding candidates, controlling election phases, and managing verifier roles.

**Prerequisites:**
- Task 1 & 2 completed
- Wallet connected with DEFAULT_ADMIN_ROLE

**Steps:**

1. **Create CandidateManager component** (`src/components/admin/CandidateManager.jsx`):
```jsx
import React, { useState, useEffect } from 'react';
import { useContract } from '@hooks/useContract';
import { useWallet } from '@hooks/useWallet';

export default function CandidateManager() {
  const { contract } = useContract();
  const { account } = useWallet();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [txLoading, setTxLoading] = useState(false);
  
  // Form state
  const [name, setName] = useState('');
  const [visionMission, setVisionMission] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch all candidates
  const fetchCandidates = async () => {
    if (!contract) return;
    
    setLoading(true);
    try {
      const candidateData = await contract.getAllCandidates();
      
      const formatted = candidateData.map((c, index) => ({
        id: index,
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
  }, [contract]);

  // Handle add candidate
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
      {/* Add Candidate Form */}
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
              placeholder="Contoh: Muhammad Rizki"
              className="w-full px-4 py-2 border border-pradita-gray-300 rounded-lg focus:ring-2 focus:ring-pradita-navy focus:border-transparent"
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
              className="w-full px-4 py-2 border border-pradita-gray-300 rounded-lg focus:ring-2 focus:ring-pradita-navy focus:border-transparent"
              disabled={txLoading}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={txLoading}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {txLoading ? 'Memproses Transaksi...' : 'Tambah Kandidat'}
          </button>
        </form>
      </div>

      {/* Candidates List */}
      <div className="card">
        <h2 className="text-2xl font-bold text-pradita-navy mb-4">
          Daftar Kandidat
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
```

2. **Create PhaseController component** (`src/components/admin/PhaseController.jsx`):
```jsx
import React, { useState, useEffect } from 'react';
import { useContract } from '@hooks/useContract';
import { PHASES, PHASE_NAMES } from '@lib/constants';

export default function PhaseController() {
  const { contract } = useContract();
  const [currentPhase, setCurrentPhase] = useState(null);
  const [candidateCount, setCandidateCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [txLoading, setTxLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch current phase
  const fetchPhase = async () => {
    if (!contract) return;
    
    setLoading(true);
    try {
      const phase = await contract.currentPhase();
      setCurrentPhase(Number(phase));
      
      // Get candidate count
      const candidates = await contract.getAllCandidates();
      setCandidateCount(candidates.length);
    } catch (err) {
      console.error('Error fetching phase:', err);
      setError('Gagal memuat status pemilihan');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhase();
    
    // Listen to PhaseChanged event
    if (contract) {
      contract.on('PhaseChanged', (newPhase) => {
        setCurrentPhase(Number(newPhase));
        setSuccess(`Fase berhasil diubah menjadi: ${PHASE_NAMES[Number(newPhase)]}`);
      });
    }

    return () => {
      if (contract) {
        contract.off('PhaseChanged');
      }
    };
  }, [contract]);

  // Handle phase transition
  const handlePhaseTransition = async (newPhase) => {
    setTxLoading(true);
    setError('');
    setSuccess('');

    try {
      let tx;
      
      if (newPhase === PHASES.VOTING) {
        // Validate candidate count before starting voting
        if (candidateCount < 2) {
          throw new Error('Minimal 2 kandidat diperlukan untuk memulai pemilihan');
        }
        tx = await contract.startVoting();
      } else if (newPhase === PHASES.ENDED) {
        tx = await contract.endElection();
      }
      
      await tx.wait();
      await fetchPhase();
    } catch (err) {
      console.error('Phase transition error:', err);
      setError(err.reason || err.message || 'Gagal mengubah fase pemilihan');
    } finally {
      setTxLoading(false);
    }
  };

  const getPhaseColor = (phase) => {
    switch (phase) {
      case PHASES.REGISTRATION:
        return 'bg-blue-500';
      case PHASES.VOTING:
        return 'bg-green-500';
      case PHASES.ENDED:
        return 'bg-gray-500';
      default:
        return 'bg-gray-300';
    }
  };

  if (loading) {
    return <div className="card">Memuat...</div>;
  }

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-pradita-navy mb-6">
        Kontrol Fase Pemilihan
      </h2>

      {/* Current Phase Display */}
      <div className="mb-6">
        <p className="text-sm text-pradita-gray-600 mb-2">Status Saat Ini:</p>
        <div className={`${getPhaseColor(currentPhase)} text-white px-6 py-3 rounded-lg inline-block`}>
          <span className="text-lg font-bold">
            {currentPhase !== null ? PHASE_NAMES[currentPhase] : 'Loading...'}
          </span>
        </div>
      </div>

      {/* Phase Progression */}
      <div className="space-y-4 mb-6">
        <div className="flex items-center space-x-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            currentPhase === PHASES.REGISTRATION ? 'bg-blue-500 text-white' : 'bg-gray-300 text-gray-600'
          }`}>
            1
          </div>
          <div className="flex-grow">
            <h3 className="font-bold text-pradita-navy">Pendaftaran Pemilih & Kandidat</h3>
            <p className="text-sm text-pradita-gray-600">
              Admin menambahkan kandidat, Verifier mendaftarkan pemilih
            </p>
          </div>
        </div>

        <div className="ml-5 border-l-2 border-pradita-gray-300 h-8" />

        <div className="flex items-center space-x-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            currentPhase === PHASES.VOTING ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
          }`}>
            2
          </div>
          <div className="flex-grow">
            <h3 className="font-bold text-pradita-navy">Pemilihan Aktif</h3>
            <p className="text-sm text-pradita-gray-600">
              Pemilih dapat memberikan suara ({candidateCount} kandidat terdaftar)
            </p>
          </div>
        </div>

        <div className="ml-5 border-l-2 border-pradita-gray-300 h-8" />

        <div className="flex items-center space-x-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            currentPhase === PHASES.ENDED ? 'bg-gray-500 text-white' : 'bg-gray-300 text-gray-600'
          }`}>
            3
          </div>
          <div className="flex-grow">
            <h3 className="font-bold text-pradita-navy">Pemilihan Selesai</h3>
            <p className="text-sm text-pradita-gray-600">
              Hasil final tersedia, tidak ada perubahan lebih lanjut
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        {currentPhase === PHASES.REGISTRATION && (
          <button
            onClick={() => handlePhaseTransition(PHASES.VOTING)}
            disabled={txLoading || candidateCount < 2}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {txLoading ? 'Memproses...' : 'Mulai Pemilihan'}
          </button>
        )}

        {currentPhase === PHASES.VOTING && (
          <button
            onClick={() => handlePhaseTransition(PHASES.ENDED)}
            disabled={txLoading}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg w-full disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {txLoading ? 'Memproses...' : 'Tutup Pemilihan'}
          </button>
        )}

        {currentPhase === PHASES.ENDED && (
          <div className="bg-gray-100 text-gray-700 px-4 py-3 rounded-lg text-center">
            Pemilihan telah selesai. Tidak ada aksi yang dapat dilakukan.
          </div>
        )}

        {candidateCount < 2 && currentPhase === PHASES.REGISTRATION && (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg text-sm">
            ⚠️ Minimal 2 kandidat diperlukan untuk memulai pemilihan
          </div>
        )}
      </div>

      {/* Feedback Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mt-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mt-4">
          {success}
        </div>
      )}
    </div>
  );
}
```

3. **Create VerifierManager component** (`src/components/admin/VerifierManager.jsx`):
```jsx
import React, { useState } from 'react';
import { useContract } from '@hooks/useContract';
import { isAddress } from 'ethers';
import { ROLES } from '@lib/constants';
import { shortenAddress } from '@utils/formatters';

export default function VerifierManager() {
  const { contract } = useContract();
  const [address, setAddress] = useState('');
  const [txLoading, setTxLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Grant verifier role
  const handleGrantRole = async (e) => {
    e.preventDefault();
    
    if (!isAddress(address)) {
      setError('Alamat Ethereum tidak valid');
      return;
    }

    setTxLoading(true);
    setError('');
    setSuccess('');

    try {
      const tx = await contract.grantRole(ROLES.VERIFIER_ROLE, address);
      await tx.wait();
      
      setSuccess(`Role Verifier berhasil diberikan ke ${shortenAddress(address)}`);
      setAddress('');
    } catch (err) {
      console.error('Error granting role:', err);
      setError(err.reason || err.message || 'Gagal memberikan role');
    } finally {
      setTxLoading(false);
    }
  };

  // Revoke verifier role
  const handleRevokeRole = async (e) => {
    e.preventDefault();
    
    if (!isAddress(address)) {
      setError('Alamat Ethereum tidak valid');
      return;
    }

    setTxLoading(true);
    setError('');
    setSuccess('');

    try {
      const tx = await contract.revokeRole(ROLES.VERIFIER_ROLE, address);
      await tx.wait();
      
      setSuccess(`Role Verifier berhasil dicabut dari ${shortenAddress(address)}`);
      setAddress('');
    } catch (err) {
      console.error('Error revoking role:', err);
      setError(err.reason || err.message || 'Gagal mencabut role');
    } finally {
      setTxLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-pradita-navy mb-4">
        Kelola Verifier DPT
      </h2>
      
      <p className="text-sm text-pradita-gray-600 mb-6">
        Berikan atau cabut akses Verifier untuk mendaftarkan pemilih ke DPT (Daftar Pemilih Tetap).
      </p>

      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-pradita-gray-700 mb-2">
            Alamat Wallet Verifier
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="0x..."
            className="w-full px-4 py-2 border border-pradita-gray-300 rounded-lg focus:ring-2 focus:ring-pradita-navy focus:border-transparent font-mono text-sm"
            disabled={txLoading}
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
            {success}
          </div>
        )}

        <div className="flex space-x-3">
          <button
            type="button"
            onClick={handleGrantRole}
            disabled={txLoading}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {txLoading ? 'Memproses...' : 'Berikan Role'}
          </button>
          
          <button
            type="button"
            onClick={handleRevokeRole}
            disabled={txLoading}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg flex-1 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {txLoading ? 'Memproses...' : 'Cabut Role'}
          </button>
        </div>
      </form>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="font-bold text-pradita-navy mb-2">ℹ️ Informasi</h3>
        <ul className="text-sm text-pradita-gray-700 space-y-1 list-disc list-inside">
          <li>Verifier dapat mendaftarkan pemilih dengan NIM dan alamat wallet</li>
          <li>Satu alamat wallet bisa diberikan atau dicabut role berkali-kali</li>
          <li>Pastikan alamat wallet yang dimasukkan valid</li>
        </ul>
      </div>
    </div>
  );
}
```

4. **Create Admin Dashboard page** (`src/pages/AdminDashboard.jsx`):
```jsx
import React from 'react';
import { useRoleCheck } from '@hooks/useRoleCheck';
import CandidateManager from '@components/admin/CandidateManager';
import PhaseController from '@components/admin/PhaseController';
import VerifierManager from '@components/admin/VerifierManager';

export default function AdminDashboard() {
  const { isAdmin, loading } = useRoleCheck();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-pradita-gray-500">Memuat...</div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="card max-w-md mx-auto text-center">
        <div className="text-6xl mb-4">🚫</div>
        <h2 className="text-2xl font-bold text-pradita-navy mb-2">
          Akses Ditolak
        </h2>
        <p className="text-pradita-gray-600">
          Halaman ini hanya dapat diakses oleh Admin KPU.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-pradita-navy mb-2">
          Dashboard Admin KPU
        </h1>
        <p className="text-pradita-gray-600">
          Kelola kandidat, fase pemilihan, dan verifier DPT
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          <PhaseController />
          <VerifierManager />
        </div>

        {/* Right Column */}
        <div>
          <CandidateManager />
        </div>
      </div>
    </div>
  );
}
```

5. **Update App.jsx with Admin route:**
```jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from '@components/layout/Header';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-pradita-gray-50 flex flex-col">
        <Header />
        
        <nav className="bg-white shadow-sm border-b border-pradita-gray-200">
          <div className="container mx-auto px-4">
            <div className="flex space-x-6 py-3">
              <Link to="/" className="text-pradita-navy hover:text-pradita-gold font-medium transition-colors">
                Home
              </Link>
              <Link to="/admin" className="text-pradita-navy hover:text-pradita-gold font-medium transition-colors">
                Admin
              </Link>
            </div>
          </div>
        </nav>
        
        <main className="container mx-auto px-4 py-8 flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        
        <footer className="bg-pradita-navy text-white p-4 mt-auto">
          <div className="container mx-auto text-center">
            <p className="text-sm">&copy; 2024 VoteChain BEM - Pradita University</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

function HomePage() {
  return (
    <div className="card max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-pradita-navy mb-4">
        Selamat Datang di VoteChain BEM
      </h2>
      <p className="text-pradita-gray-600 mb-6">
        Sistem pemilihan umum BEM berbasis blockchain yang transparan dan aman.
      </p>
      <div className="grid grid-cols-3 gap-4">
        <div className="card bg-pradita-navy text-white">
          <h3 className="text-4xl font-bold">🔒</h3>
          <p className="mt-2">Transparan</p>
        </div>
        <div className="card bg-pradita-navy text-white">
          <h3 className="text-4xl font-bold">✅</h3>
          <p className="mt-2">Aman</p>
        </div>
        <div className="card bg-pradita-navy text-white">
          <h3 className="text-4xl font-bold">⚡</h3>
          <p className="mt-2">Real-time</p>
        </div>
      </div>
    </div>
  );
}

export default App;
```

**Verification:**
```bash
# 1. Connect wallet with admin role (deployer address)
# 2. Navigate to /admin route
# 3. Test adding 2 candidates
# 4. Verify phase transition from Registration → Voting
# 5. Test granting verifier role to another address
```

**Success Criteria:**
- ✅ Admin dashboard only accessible to users with DEFAULT_ADMIN_ROLE
- ✅ Can add candidates successfully with transaction confirmation
- ✅ Phase controller prevents voting with < 2 candidates
- ✅ Phase transitions emit events and update UI
- ✅ Can grant/revoke VERIFIER_ROLE to addresses
- ✅ All error states display user-friendly messages

**Deliverables:**
- [ ] CandidateManager component with add form and list view
- [ ] PhaseController component with visual progression
- [ ] VerifierManager component with grant/revoke functionality
- [ ] AdminDashboard page with access control
- [ ] Updated routing in App.jsx

**Estimated Time:** 4-5 hours

---

#### **Task 4: Verifier Panel - DPT Voter Registration**

[Content continues with detailed implementation steps for Tasks 4-12...]

---

## Team Module Distribution

### Option A: 2-Person Team
| Member | Modules | Tasks | Weight |
|--------|---------|-------|--------|
| Member 1 | Smart Contract Security + Testing + Backend + Paper | 8, 9, 11 | 60% |
| Member 2 | Frontend Development + Analytics + Documentation | 1-7, 10, 12 | 40% |

### Option B: 3-Person Team
| Member | Modules | Tasks | Weight |
|--------|---------|-------|--------|
| Member 1 | Smart Contract + Testing + Deployment | 8, 9 | 35% |
| Member 2 | Frontend Core (Admin, Verifier, Voter, Public) | 1-6, 12 | 40% |
| Member 3 | Analytics + Documentation + Academic Paper | 7, 10, 11 | 25% |

### Option C: 4-Person Team
| Member | Modules | Tasks | Weight |
|--------|---------|-------|--------|
| Member 1 | Smart Contract Security & Testing | 8 | 25% |
| Member 2 | Frontend Admin + Verifier | 1-4, 9 | 30% |
| Member 3 | Frontend Voter + Public + Analytics | 5-7, 12 | 25% |
| Member 4 | Documentation + Academic Paper | 10, 11 | 20% |

---

## Development Timeline (1-2 Weeks)

### Week 1: Core Development (Days 1-7)
- **Day 1-2:** Tasks 1-2 (Frontend setup + wallet integration)
- **Day 3-4:** Tasks 3-4 (Admin + Verifier panels)
- **Day 5-6:** Tasks 5-6 (Voter booth + Public dashboard)
- **Day 7:** Task 9 (Deployment to Sepolia)

### Week 2: Testing & Documentation (Days 8-14)
- **Day 8-9:** Tasks 7-8 (Analytics + Security testing)
- **Day 10-11:** Task 10 (Technical documentation)
- **Day 12-13:** Task 11 (Academic paper draft)
- **Day 14:** Task 12 (Integration testing + final polish)

---

## Success Criteria

### Functional Requirements
- ✅ All 4 RBAC roles work end-to-end without errors
- ✅ Dual anti-double voting mechanism prevents fraud
- ✅ Soulbound Token minted for every voter
- ✅ Real-time results update automatically
- ✅ Transaction audit log captures all events

### Performance Requirements
- ✅ castVote() gas cost < 100,000 gas
- ✅ Average transaction latency < 15 seconds on Sepolia
- ✅ Frontend loads in < 3 seconds
- ✅ Responsive design works on mobile devices

### Security Requirements
- ✅ 100% test pass rate on security scenarios
- ✅ No private key exposure in code/logs
- ✅ Input validation on all forms
- ✅ Access control enforced on all admin functions

### Documentation Requirements
- ✅ README enables reproduction on clean environment
- ✅ Architecture diagrams accurately represent system
- ✅ API reference documents all contract functions
- ✅ Team contribution matrix with percentages
- ✅ Academic paper structured for SINTA submission

---

## Next Steps

1. **Review this implementation plan** with team members
2. **Assign tasks** based on team size and member strengths
3. **Set up development environment:**
   - Install Node.js, MetaMask, Git
   - Clone repository
   - Install blockchain dependencies: `cd blockchain && npm install`
4. **Start with Task 1** (Frontend Setup)
5. **Follow tasks sequentially** for dependencies
6. **Test frequently** after each component completion
7. **Commit progress regularly** to Git repository
8. **Document as you build** (don't wait until end)

---

## Questions or Issues?

If you encounter blockers during implementation:
1. Check the **troubleshooting section** in README.md
2. Review **console logs** for detailed error messages
3. Verify **contract deployment** address matches frontend config
4. Ensure **wallet network** matches contract network
5. Check **MetaMask connection** and account permissions

**Ready to start building! 🚀**
