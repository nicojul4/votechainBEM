/**
 * VoteChain BEM - Contract Integration Hook
 * Handles smart contract instance creation and interaction (signed + read-only fallback)
 * Author: Bentley Arshavin
 */

import { useState, useEffect, useMemo } from 'react';
import { Contract, JsonRpcProvider } from 'ethers';
import { useWallet } from './useWallet';
import { NETWORKS } from '@lib/constants';
import contractInfo from '@lib/contractInfo.json';

export function useContract() {
  const { signer, provider, chainId } = useWallet();
  const [contract, setContract] = useState(null);
  const [contractAddress, setContractAddress] = useState(contractInfo.address || null);
  const [error, setError] = useState(null);

  const readOnlyContract = useMemo(() => {
    try {
      const address = contractInfo.address;
      if (!address) return null;

      if (provider) {
        return new Contract(address, contractInfo.abi, provider);
      }

      const rpcUrl =
        contractInfo.network === 'sepolia'
          ? NETWORKS.sepolia.rpcUrl
          : NETWORKS.localhost.rpcUrl;
      const rpcProvider = new JsonRpcProvider(rpcUrl);
      return new Contract(address, contractInfo.abi, rpcProvider);
    } catch (err) {
      console.error('Read-only contract error:', err);
      return null;
    }
  }, [provider]);

  useEffect(() => {
    if (!signer || !chainId) {
      setContract(null);
      return;
    }

    try {
      const address = contractInfo.address;

      if (!address) {
        throw new Error('Contract address not found. Please deploy the contract first.');
      }

      const contractInstance = new Contract(
        address,
        contractInfo.abi,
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
    readOnlyContract,
    contractAddress,
    error,
    isReady: !!contract,
  };
}
