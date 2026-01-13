'use client';

import { useAuth } from '@/firebase/provider';
import { useIdToken, useAuthState } from 'react-firebase-hooks/auth';
import type { User as FirebaseUser } from 'firebase/auth';

export type User = FirebaseUser;

export function useUser() {
  const auth = useAuth();
  // useAuthState est sécuritaire à utiliser, car il gère l'état initial.
  const [user, loading, error] = useAuthState(auth);

  // Correction : Nous utilisons maintenant 'auth' directement.
  // useIdToken gérera en interne l'attente de l'utilisateur.
  // Cela évite de passer un objet `user` qui pourrait être `null` au départ.
  const [idToken, idTokenLoading, idTokenError] = useIdToken(auth);

  return {
    user,
    idToken,
    loading: loading || idTokenLoading,
    error: error || idTokenError,
  };
}
