'use client';

import { useAuth } from '@/firebase/provider';
import { useIdToken, useAuthState } from 'react-firebase-hooks/auth';
import type { User as FirebaseUser } from 'firebase/auth';

export type User = FirebaseUser;

export function useUser() {
  const auth = useAuth();
  const [user, loading, error] = useAuthState(auth);
  const [idToken, idTokenLoading, idTokenError] = useIdToken(user);

  // The useIdToken hook doesn't provide the full IdTokenResult,
  // so we'll just return the user object for now.
  // We can adapt this if claims are needed later.

  return {
    user,
    idToken, // This is just the string token, not the result object
    loading: loading || idTokenLoading,
    error: error || idTokenError,
  };
}
