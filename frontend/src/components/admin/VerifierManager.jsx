/**
 * VoteChain BEM - Verifier Manager Component
 * Admin interface for granting/revoking verifier roles
 * Author: Mark Justin Gunawan
 */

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
        Berikan atau cabut akses Verifier untuk mendaftarkan pemilih.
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
            className="input-field font-mono text-sm"
            disabled={txLoading}
          />
        </div>

        {error && <div className="alert-error text-sm">{error}</div>}
        {success && <div className="alert-success text-sm">{success}</div>}

        <div className="flex space-x-3">
          <button
            type="button"
            onClick={handleGrantRole}
            disabled={txLoading}
            className="btn-primary flex-1 disabled:opacity-50"
          >
            {txLoading ? '⏳' : '✅'} Berikan Role
          </button>
          
          <button
            type="button"
            onClick={handleRevokeRole}
            disabled={txLoading}
            className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg flex-1 disabled:opacity-50 transition-colors"
          >
            {txLoading ? '⏳' : '❌'} Cabut Role
          </button>
        </div>
      </form>

      <div className="mt-6 p-4 alert-info">
        <h3 className="font-bold text-pradita-navy mb-2">ℹ️ Informasi</h3>
        <ul className="text-sm text-pradita-gray-700 space-y-1 list-disc list-inside">
          <li>Verifier dapat mendaftarkan pemilih dengan NIM hash + wallet</li>
          <li>Pastikan alamat wallet yang dimasukkan valid</li>
        </ul>
      </div>
    </div>
  );
}
