/**
 * VoteChain BEM - Main Application Component
 * Team: Nicolas Julian Kurnia P, Bentley Arshavin, Mark Justin Gunawan
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WalletProvider } from '@hooks/useWallet';
import Header from '@components/layout/Header';
import Footer from '@components/layout/Footer';
import HomePage from '@pages/HomePage';
import AdminDashboard from '@pages/AdminDashboard';
import VerifierDashboard from '@pages/VerifierDashboard';
import VoterPage from '@pages/VoterPage';
import ResultsPage from '@pages/ResultsPage';

function App() {
  return (
    <WalletProvider>
      <Router>
        <div className="min-h-screen bg-[#0E0E13] text-gray-100 flex flex-col">
          <Header />

          {/* Main Content */}
          <main className="relative z-10 container mx-auto px-4 py-8 flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/vote" element={<VoterPage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="/verifier" element={<VerifierDashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </WalletProvider>
  );
}

export default App;
