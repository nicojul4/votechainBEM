/**
 * VoteChain BEM - Wallet Connection Hook & Context
 * Handles MetaMask wallet connection and account management
 * Author: Bentley Arshavin
 */

import { createContext, createElement, useContext, useState, useEffect, useCallback } from 'react';
import { BrowserProvider } from 'ethers';

const WalletContext = createContext(null);

export function WalletProvider({ children }) {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [error, setError] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const isMetaMaskInstalled = () => {
    return typeof window.ethereum !== 'undefined';
  };

  const syncWalletState = useCallback(async (requestAccess = false) => {
    if (!isMetaMaskInstalled()) {
      if (requestAccess) {
        setError('MetaMask tidak terdeteksi. Silakan install MetaMask extension.');
      }
      return;
    }

    const browserProvider = new BrowserProvider(window.ethereum);
    const accounts = await browserProvider.send(
      requestAccess ? 'eth_requestAccounts' : 'eth_accounts',
      []
    );

    if (accounts.length === 0) {
      setAccount(null);
      setProvider(null);
      setSigner(null);
      setChainId(null);
      return;
    }

    const nextSigner = await browserProvider.getSigner();
    const network = await browserProvider.getNetwork();

    setProvider(browserProvider);
    setSigner(nextSigner);
    setAccount(accounts[0]);
    setChainId(Number(network.chainId));
    setError(null);
  }, []);

  const connect = useCallback(async () => {
    setIsConnecting(true);
    setError(null);
    try {
      await syncWalletState(true);
    } catch (err) {
      console.error('Connection error:', err);
      setError(err.message || 'Gagal menghubungkan wallet');
    } finally {
      setIsConnecting(false);
    }
  }, [syncWalletState]);

  const disconnect = useCallback(() => {
    setAccount(null);
    setProvider(null);
    setSigner(null);
    setChainId(null);
    setError(null);
  }, []);

  const switchNetwork = useCallback(async (targetChainId = 31337) => {
    if (!isMetaMaskInstalled()) return;
    const hexChainId = `0x${targetChainId.toString(16)}`;
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: hexChainId }],
      });
    } catch (err) {
      const code = err?.code || err?.data?.originalError?.code;
      if (code === 4902 || targetChainId === 31337 || targetChainId === 11155111) {
        try {
          const chainParams =
            targetChainId === 11155111
              ? {
                  chainId: '0xaa36a7',
                  chainName: 'Sepolia Testnet',
                  nativeCurrency: { name: 'SepoliaETH', symbol: 'ETH', decimals: 18 },
                  rpcUrls: ['https://ethereum-sepolia-rpc.publicnode.com'],
                  blockExplorerUrls: ['https://sepolia.etherscan.io'],
                }
              : {
                  chainId: '0x7a69',
                  chainName: 'Localhost 8545 (Hardhat)',
                  nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
                  rpcUrls: ['http://localhost:8545'],
                };
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [chainParams],
          });
        } catch (addErr) {
          setError(addErr.message || 'Gagal menambahkan jaringan');
        }
      } else {
        setError(err.message);
      }
    }
  }, []);

  useEffect(() => {
    if (!isMetaMaskInstalled()) return;

    const handleAccountsChanged = async (accounts) => {
      if (accounts.length === 0) {
        disconnect();
      } else {
        try {
          await syncWalletState(false);
        } catch (err) {
          console.error('Failed to sync account change:', err);
        }
      }
    };

    const handleChainChanged = () => {
      window.location.reload();
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      if (window.ethereum.removeListener) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, [disconnect, syncWalletState]);

  useEffect(() => {
    syncWalletState(false).catch((err) => {
      console.error('Auto-connect failed:', err);
    });
  }, [syncWalletState]);

  const value = {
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

  return createElement(WalletContext.Provider, { value }, children);
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}
