'use client';

import { useAuth } from '@/firebase/provider';
import { useIdTokenResult, useAuthState } from 'react-firebase-hooks/auth';

export type User = ReturnType<typeof useIdTokenResult>['user'];

export function useUser() {
  const auth = useAuth();
  const [user, loading, error] = useAuthState(auth);
  const {
    idTokenResult,
    loading: idTokenResultLoading,
    error: idTokenResultError,
  } = useIdTokenResult(user, true);

  return {
    user,
    idTokenResult,
    loading: loading || idTokenResultLoading,
    error: error || idTokenResultError,
  };
}
