# VoteChain BEM - Quick Start Guide

**Team:** Nicolas Julian Kurnia P, Bentley Arshavin, Mark Justin Gunawan

---

## 🚀 First Time Setup (Do Once)

### 1. Install Dependencies

```bash
# Install blockchain dependencies
cd blockchain
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure MetaMask

1. Install MetaMask browser extension
2. Add Hardhat Local Network:
   - **Network Name:** Localhost 8545
   - **RPC URL:** http://127.0.0.1:8545
   - **Chain ID:** 31337
   - **Currency Symbol:** ETH

3. Import Hardhat Test Accounts:

**Admin Account (Account #0):**
```
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d727fd9593
Address: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
```

**Verifier Account (Account #1):**
```
Private Key: 0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
Address: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8
```

**Voter Account (Account #2):**
```
Private Key: 0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a
Address: 0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC
```

---

## ▶️ Running the Application

### Terminal 1: Start blockchain and deploy
```bash
cd blockchain
npm run deploy:local
```
Perintah ini otomatis menyalakan Hardhat node di latar belakang bila belum aktif, lalu melakukan deploy. Node tetap berjalan di `http://127.0.0.1:8545` untuk frontend dan MetaMask.

**Expected output:**
```
Deploying VoteChainBEM...
Network : localhost
Deployer: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
VoteChainBEM deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
Seeding 2 pasangan calon demo...
2 pasangan calon demo berhasil ditambahkan.
ABI & contract address disimpan ke: /home/nicolas/pemilihanBEM/frontend/src/lib/contractInfo.json
```

### Terminal 2: Start Frontend
```bash
cd frontend
npm run dev
```

**Access:** http://localhost:5173

---

## 🧪 Testing Guide

### Test Flow 1: Admin Functionality

1. **Connect Wallet:**
   - Switch MetaMask to "Localhost 8545"
   - Switch account to Admin (0xf39F...)
   - Click "Connect Wallet" button
   - Role badge should show "Admin KPU"

2. **Navigate to Admin Dashboard:**
   - Click "👨‍💼 Admin" in navigation
   - You should see three panels:
     - Kontrol Fase Pemilihan (left top)
     - Kelola Verifier DPT (left bottom)
     - Tambah Kandidat (right)

3. **Add a Candidate:**
   - Fill in:
     - **Nama:** Paslon 03 - Galih & Hana
     - **Visi & Misi:** Pradita Unggul: Digitalisasi Layanan dan Pemberdayaan Mahasiswa
   - Click "➕ Tambah Kandidat"
   - Wait for MetaMask popup → Confirm transaction
   - Wait for success message
   - New candidate should appear in list with 0 votes

4. **Grant Verifier Role:**
   - Copy Verifier address: `0x70997970C51812dc3A010C7d01b50e0d17dc79C8`
   - Paste in "Alamat Wallet Verifier" field
   - Click "✅ Berikan Role"
   - Confirm transaction in MetaMask
   - Success message should appear

5. **Start Voting Phase:**
   - Verify "Kontrol Fase Pemilihan" shows "Pendaftaran"
   - Verify candidate count shows (3 kandidat)
   - Click "▶️ Mulai Pemilihan"
   - Confirm transaction
   - Phase should change to "Pemilihan" (green badge)

---

### Test Flow 2: Role Badge Verification

1. **Switch to Verifier Account:**
   - Change MetaMask account to 0x7099... (Verifier)
   - Refresh page or wait for auto-reconnect
   - Role badge should show "Verifier DPT" (blue)

2. **Try Accessing Admin Page:**
   - Click "👨‍💼 Admin" in navigation
   - Should see "🚫 Akses Ditolak" message
   - Confirms RBAC is working correctly

3. **Switch to Public Account:**
   - Change MetaMask account to any other Hardhat account
   - Role badge should show "Publik" (gray)

---

## 🔍 Troubleshooting

### Issue: "MetaMask tidak terdeteksi"
**Solution:** 
- Ensure MetaMask extension is installed and enabled
- Refresh the page
- Check browser console for errors

### Issue: "Gagal menghubungkan wallet"
**Solution:**
- Verify Hardhat node is running (Terminal 1)
- Check MetaMask is on "Localhost 8545" network
- Try disconnecting and reconnecting wallet

### Issue: "Contract address not found"
**Solution:**
- Ensure you ran deployment script (Terminal 2)
- Check `frontend/src/lib/contractInfo.json` exists and has address
- Re-run deployment if needed

### Issue: Transaction stuck on "Memproses..."
**Solution:**
- Check Hardhat node terminal for errors
- Ensure account has ETH (all Hardhat accounts start with 10,000 ETH)
- Try restarting Hardhat node and redeploying

### Issue: "Only admin can call this function"
**Solution:**
- Verify you're using the Admin account (0xf39F...)
- Check role badge in header shows "Admin KPU"
- If not, reconnect with correct account

### Issue: "Minimal 2 kandidat diperlukan"
**Solution:**
- Deployment script seeds 2 demo candidates automatically
- If you restarted node without redeploying, candidates are lost
- Re-run deployment script to seed demo data

---

## 📂 Project Structure Reference

```
pemilihanBEM/
├── blockchain/
│   ├── contracts/VoteChainBEM.sol   # Smart contract
│   ├── scripts/deploy.js            # Deployment script
│   └── test/                        # Contract tests
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Header.jsx       # Wallet connection UI
│   │   │   │   └── Footer.jsx       # Footer with team info
│   │   │   └── admin/
│   │   │       ├── CandidateManager.jsx  # Add candidates
│   │   │       ├── PhaseController.jsx   # Manage phases
│   │   │       └── VerifierManager.jsx   # Grant/revoke roles
│   │   ├── pages/
│   │   │   ├── HomePage.jsx         # Landing page
│   │   │   └── AdminDashboard.jsx   # Admin panel
│   │   ├── hooks/
│   │   │   ├── useWallet.js         # Wallet connection
│   │   │   ├── useContract.js       # Contract instance
│   │   │   └── useRoleCheck.js      # Role verification
│   │   ├── utils/
│   │   │   └── formatters.js        # Formatting utilities
│   │   └── lib/
│   │       ├── constants.js         # App constants
│   │       └── contractInfo.json    # Contract ABI & address
│   └── package.json
│
├── IMPLEMENTATION.md   # Full implementation plan
├── PROGRESS.md         # Current progress & contribution matrix
└── QUICKSTART.md       # This file
```

---

## 🎯 Development Workflow

### For Nicolas (CandidateManager & Frontend Core)
```bash
# Edit component
nano frontend/src/components/admin/CandidateManager.jsx

# Test locally
cd frontend && npm run dev

# Build to verify no errors
npm run build
```

### For Bentley (Hooks & PhaseController)
```bash
# Edit hook
nano frontend/src/hooks/useWallet.js

# Edit component
nano frontend/src/components/admin/PhaseController.jsx

# Test wallet connection
npm run dev
```

### For Mark (Utilities & VerifierManager)
```bash
# Edit utilities
nano frontend/src/utils/formatters.js

# Edit component
nano frontend/src/components/admin/VerifierManager.jsx

# Test
npm run dev
```

---

## 📝 Git Workflow (Recommended)

```bash
# Pull latest changes
git pull origin main

# Create feature branch
git checkout -b task-4-verifier-panel

# Make changes...
# Test locally...

# Stage changes
git add frontend/src/components/verifier/

# Commit with descriptive message
git commit -m "feat: Add VoterRegistration component (Task 4 - Mark)"

# Push to remote
git push origin task-4-verifier-panel

# Create pull request for team review
```

---

## 🔥 Hot Reload Development

The frontend uses Vite with hot reload - **no need to restart** after code changes!

1. Keep `npm run dev` running
2. Edit component files
3. Save
4. Browser auto-refreshes with changes

**Exception:** If you change `vite.config.js` or `tailwind.config.js`, restart the dev server.

---

## ✅ Daily Checklist

Before starting work:
- [ ] Pull latest code from git
- [ ] Start Hardhat node (Terminal 1)
- [ ] Deploy contract (Terminal 2)
- [ ] Start frontend dev server (Terminal 3)
- [ ] Connect MetaMask with correct account
- [ ] Verify wallet connection works

Before committing:
- [ ] Run `npm run build` to check for errors
- [ ] Test your changes in browser
- [ ] Update PROGRESS.md if completing a task
- [ ] Add author comment to new files
- [ ] Write clear commit message

---

## 🆘 Need Help?

**Check these files first:**
- `IMPLEMENTATION.md` - Detailed task breakdown
- `PROGRESS.md` - Current status & contribution matrix
- `blockchain/test/VoteChainBEM.test.js` - Contract usage examples

**Common References:**
- Ethers.js v6 docs: https://docs.ethers.org/v6/
- React Router: https://reactrouter.com/
- Tailwind CSS: https://tailwindcss.com/docs
- Hardhat: https://hardhat.org/docs

---

Ready to build! 🚀 Start with Task 4 (Verifier Panel) next.
