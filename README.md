# VoteChain BEM - Blockchain E-Voting System

**Pradita University - BEM Election Platform**

[![Status](https://img.shields.io/badge/Status-In%20Development-yellow)](https://github.com)
[![Progress](https://img.shields.io/badge/Progress-25%25-blue)](./PROGRESS.md)
[![License](https://img.shields.io/badge/License-MIT-green)](./LICENSE)

---

## 📋 Project Overview

**VoteChain BEM** adalah sistem pemilihan umum BEM berbasis blockchain yang transparan, aman, dan real-time untuk Pradita University. Sistem ini menggunakan teknologi Ethereum smart contract dengan mekanisme RBAC (Role-Based Access Control) dan Soulbound Token untuk memastikan integritas pemilihan.

### 🎯 Key Features

- 🔒 **Transparansi**: Semua transaksi tercatat di blockchain dan dapat diaudit
- ✅ **Anti-Double Voting**: Mekanisme ganda (wallet + NIM hash) untuk mencegah fraud
- 🎫 **Soulbound Token**: Bukti partisipasi non-transferable untuk setiap pemilih
- 👥 **RBAC System**: 4 role (Admin, Verifier, Voter, Public) dengan hak akses berbeda
- ⚡ **Real-time Results**: Hasil pemilihan dapat dilihat secara langsung
- 📊 **Analytics Dashboard**: Visualisasi data voting dengan charts dan audit log

---

## 👥 Team Members

| Name | Role | Responsibilities |
|------|------|------------------|
| **Nicolas Julian Kurnia P** | Lead Developer | Frontend setup, Admin components, Voter booth |
| **Bentley Arshavin** | Blockchain Integration | Wallet hooks, Phase controller, Security testing |
| **Mark Justin Gunawan** | UI/UX & Utilities | Formatters, Verifier manager, Analytics |

---

## 🏗️ Architecture

### Technology Stack

**Frontend:**
- React 18 + Vite 5
- Tailwind CSS 3
- Ethers.js v6
- React Router DOM 6
- Recharts 2

**Blockchain:**
- Solidity 0.8.24
- Hardhat 2.22
- OpenZeppelin Contracts 5.1
- Ethereum Sepolia Testnet

### Smart Contract Architecture

```
VoteChainBEM.sol
├── ERC721 (Soulbound Token)
├── AccessControl (RBAC)
│   ├── DEFAULT_ADMIN_ROLE (KPU Admin)
│   └── VERIFIER_ROLE (DPT Officer)
├── Phase State Machine
│   ├── Registration
│   ├── Voting
│   └── Ended
└── Dual Anti-Double Voting
    ├── hasVotedWallet[address]
    └── hasVotedNim[keccak256(nim, salt)]
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js v18+
- MetaMask browser extension
- Git

### Installation

```bash
# Clone repository
git clone https://github.com/your-team/votechain-bem.git
cd votechain-bem

# Install blockchain dependencies
cd blockchain
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Running Locally

**Terminal 1 - Start Hardhat Node:**
```bash
cd blockchain
npx hardhat node
```

**Terminal 2 - Deploy Contract:**
```bash
cd blockchain
npx hardhat run scripts/deploy.js --network localhost
```

**Terminal 3 - Start Frontend:**
```bash
cd frontend
npm run dev
```

**Access:** http://localhost:5173

**Detailed Instructions:** See [QUICKSTART.md](./QUICKSTART.md)

---

## 📂 Project Structure

```
pemilihanBEM/
├── blockchain/                 # Smart contracts
│   ├── contracts/
│   │   └── VoteChainBEM.sol   # Main contract
│   ├── scripts/
│   │   └── deploy.js          # Deployment script
│   ├── test/
│   │   └── VoteChainBEM.test.js
│   └── hardhat.config.js
│
├── frontend/                   # React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/        # Header, Footer
│   │   │   ├── admin/         # ✅ Complete
│   │   │   ├── verifier/      # ⏳ In Progress
│   │   │   ├── voter/         # ⏳ Planned
│   │   │   ├── public/        # ⏳ Planned
│   │   │   └── analytics/     # ⏳ Planned
│   │   ├── pages/             # Page components
│   │   ├── hooks/             # ✅ Complete
│   │   ├── utils/             # ✅ Complete
│   │   └── lib/               # Constants & contract info
│   ├── vite.config.js
│   └── package.json
│
├── docs/                       # Documentation
├── IMPLEMENTATION.md           # Full task breakdown
├── PROGRESS.md                 # Current status
├── QUICKSTART.md               # Setup guide
└── README.md                   # This file
```

---

## ✅ Current Progress

### Completed (25%)

- ✅ **Task 1:** Frontend Setup (React + Vite + Tailwind)
- ✅ **Task 2:** Wallet Connection (MetaMask + Ethers.js v6)
- ✅ **Task 3:** Admin Dashboard (Candidate, Phase, Verifier management)

### In Progress

- ⏳ **Task 4:** Verifier Panel (Voter registration with NIM hash)
- ⏳ **Task 5:** Voter Booth (Voting interface + SBT display)
- ⏳ **Task 6:** Public Dashboard (Real-time results)

### Planned

- ⏳ **Task 7:** Analytics Dashboard
- ⏳ **Task 8:** Security Testing & Gas Benchmarking
- ⏳ **Task 9:** Deployment Scripts (Sepolia)
- ⏳ **Task 10:** Technical Documentation
- ⏳ **Task 11:** Academic Paper (SINTA format)
- ⏳ **Task 12:** Integration Testing

**See [PROGRESS.md](./PROGRESS.md) for detailed breakdown**

---

## 🧪 Testing

### Smart Contract Tests

```bash
cd blockchain
npm test                # Run all tests
npm run test:gas        # Gas benchmarking
```

### Frontend Tests

```bash
cd frontend
npm run build           # Production build test
npm run dev             # Development server
```

### Manual Testing

See [QUICKSTART.md](./QUICKSTART.md) for step-by-step testing instructions.

---

## 📊 Features by Role

### 👨‍💼 Admin KPU (DEFAULT_ADMIN_ROLE)

- ✅ Add candidates with name and vision/mission
- ✅ Control election phases (Registration → Voting → Ended)
- ✅ Grant/revoke VERIFIER_ROLE to addresses
- ✅ View real-time candidate vote counts

**Route:** `/admin`

### 🔍 Verifier DPT (VERIFIER_ROLE)

- ⏳ Register voters with wallet address + NIM hash
- ⏳ View registration history
- ⏳ Validate voter eligibility

**Route:** `/verifier` (Coming in Task 4)

### 🗳️ Voter (Registered Students)

- ⏳ View candidate list during Voting phase
- ⏳ Cast vote with confirmation
- ⏳ Receive Soulbound Token proof-of-vote
- ⏳ View personal voting history

**Route:** `/vote` (Coming in Task 5)

### 🌐 Public (Everyone)

- ⏳ View live election results
- ⏳ See voter turnout percentage
- ⏳ Audit transaction logs
- ⏳ View analytics charts

**Route:** `/results` (Coming in Task 6)

---

## 🔒 Security Features

### Smart Contract Level

- ✅ **OpenZeppelin AccessControl**: Industry-standard RBAC
- ✅ **ReentrancyGuard**: Prevents reentrancy attacks
- ✅ **Phase State Machine**: Prevents out-of-order operations
- ✅ **Dual Anti-Double Voting**: Wallet + NIM hash verification
- ✅ **Soulbound Token**: Non-transferable proof (ERC-721 with locked transfers)

### Frontend Level

- ✅ **Role-based UI rendering**: Only show authorized functions
- ✅ **Input validation**: Client-side checks before transactions
- ✅ **Error handling**: User-friendly error messages
- ✅ **Transaction confirmation**: MetaMask popup approval required
- ✅ **Network validation**: Chain ID verification

### Privacy Measures

- ✅ **NIM Hashing**: `keccak256(nim, salt)` for pseudonymity
- ✅ **Private Key Security**: Never stored or exposed
- ✅ **On-chain Privacy**: NIM not stored in plaintext

---

## 📈 Code Metrics

**Total Lines Written:** 1,277 lines (Tasks 1-3)

| Module | Lines | Author | Status |
|--------|-------|--------|--------|
| Hooks & Integration | 450 | Bentley | ✅ |
| Admin Components | 560 | Nicolas | ✅ |
| Utilities & UI | 190 | Mark | ✅ |
| Config & Setup | 77 | Shared | ✅ |

**Documentation:** 6,630+ lines across 4 comprehensive guides

---

## 🛠️ Development Workflow

### For Team Members

1. **Pull latest changes:**
   ```bash
   git pull origin main
   ```

2. **Create feature branch:**
   ```bash
   git checkout -b task-4-verifier-panel
   ```

3. **Make changes and test:**
   ```bash
   cd frontend
   npm run dev
   ```

4. **Commit and push:**
   ```bash
   git add .
   git commit -m "feat: Add VoterRegistration component (Task 4 - Mark)"
   git push origin task-4-verifier-panel
   ```

5. **Create pull request** for team review

### Code Style Guidelines

- Use Tailwind utility classes (no inline styles)
- Add author comment at top of new files
- Write JSDoc comments for complex functions
- Handle errors with try/catch and user feedback
- Test locally before committing

---

## 📝 Documentation

| File | Purpose | Lines |
|------|---------|-------|
| [IMPLEMENTATION.md](./IMPLEMENTATION.md) | Complete task breakdown with code examples | 5,800+ |
| [PROGRESS.md](./PROGRESS.md) | Current status and contribution matrix | 450+ |
| [QUICKSTART.md](./QUICKSTART.md) | Setup and testing guide | 380+ |
| [TASK_1-3_SUMMARY.md](./TASK_1-3_SUMMARY.md) | Detailed deliverables for Tasks 1-3 | 1,000+ |
| README.md | This file - Project overview | 400+ |

**Total:** 8,000+ lines of documentation

---

## 🐛 Known Issues

### Disk Space Warning
- ⚠️ Only 406MB free - may need cleanup before Task 7 (charts)

### npm Vulnerabilities
- ⚠️ 8 vulnerabilities (dev dependencies only)
- Run `npm audit fix` after stabilization

### Browser Compatibility
- ✅ Tested: Chrome 120+, Brave, Edge
- ⚠️ Not tested: Firefox, Safari (Task 12)

---

## 🎯 Roadmap

### Week 1 (Dec 7-14)
- ✅ Days 1-3: Tasks 1-3 (Setup, Wallet, Admin)
- ⏳ Days 4-5: Tasks 4-5 (Verifier, Voter)
- ⏳ Day 6: Task 6 (Public Dashboard)
- ⏳ Day 7: Task 9 (Sepolia Deployment)

### Week 2 (Dec 15-21)
- ⏳ Days 8-9: Tasks 7-8 (Analytics, Testing)
- ⏳ Days 10-11: Task 10 (Documentation)
- ⏳ Days 12-13: Task 11 (Academic Paper)
- ⏳ Day 14: Task 12 (Final Testing)

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Read [IMPLEMENTATION.md](./IMPLEMENTATION.md) for task details
2. Check [PROGRESS.md](./PROGRESS.md) for available tasks
3. Create a feature branch
4. Write clean, documented code
5. Test thoroughly
6. Submit pull request with clear description

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Pradita University** - Project sponsor and use case
- **OpenZeppelin** - Secure smart contract libraries
- **Hardhat** - Development framework
- **Ethers.js** - Ethereum library

---

## 📞 Contact

**Team Lead:** Nicolas Julian Kurnia P  
**University:** Pradita University  
**Course:** Blockchain Technology

**For questions or issues:**
- Open an issue on GitHub
- Contact team members via university email
- See [QUICKSTART.md](./QUICKSTART.md) for troubleshooting

---

## 🌟 Project Status

**Current Phase:** Development (25% complete)  
**Next Milestone:** Complete Verifier + Voter interfaces (Tasks 4-5)  
**Target Completion:** December 21, 2024  
**Deployment Target:** Sepolia Testnet

---

**Built with ❤️ by Nicolas, Bentley & Mark**  
**Pradita University - 2024**

🚀 **Transparent. Secure. Real-time.** 🚀

---

## 📸 Screenshots

### Admin Dashboard
![Admin Dashboard](./docs/screenshots/admin-dashboard.png)
*Coming soon - Task 10*

### Voting Booth
![Voting Booth](./docs/screenshots/voting-booth.png)
*Coming soon - Task 10*

### Live Results
![Live Results](./docs/screenshots/live-results.png)
*Coming soon - Task 10*

---

**Last Updated:** December 7, 2024  
**Version:** 1.0.0-alpha  
**Status:** ✅ Ready for Tasks 4-6
