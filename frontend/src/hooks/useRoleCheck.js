/**
 * VoteChain BEM - Role Check Hook
 * Verifies user RBAC roles from smart contract
 * Author: Bentley Arshavin
 */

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
          contract.isRegisteredWallet(account),
        ]);

        setRoles({ isAdmin, isVerifier, isVoter });
        console.log('✅ Role check:', { isAdmin, isVerifier, isVoter });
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
