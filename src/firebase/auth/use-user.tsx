'use client';

import { useAuth } from '@/firebase/provider';
import { useIdToken, useAuthState } from 'react-firebase-hooks/auth';
import type { User as FirebaseUser } from 'firebase/auth';
import { useEffect, useState } from 'react';

export type User = FirebaseUser;

export function useUser() {
  const auth = useAuth();
  const [user, loading, error] = useAuthState(auth);
  const [idToken, idTokenLoading, idTokenError] = useIdToken(user, {
    skip: !user,
  });
  
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  if (!isClient) {
    return { user: undefined, idToken: undefined, loading: true, error: undefined };
  }

  return {
    user,
    idToken, // This is just the string token, not the result object
    loading: loading || idTokenLoading,
    error: error || idTokenError,
  };
}
