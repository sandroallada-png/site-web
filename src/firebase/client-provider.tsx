'use client';
import type { FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import type { PropsWithChildren } from 'react';
import { useMemo } from 'react';
import { initializeFirebase, FirebaseProvider } from '@/firebase/provider';

type FirebaseClientProviderProps = PropsWithChildren<{
  firebaseApp: FirebaseApp;
}>;

export function FirebaseClientProvider({
  firebaseApp,
  children,
}: FirebaseClientProviderProps) {
  const providers = useMemo(() => {
    const auth = getAuth(firebaseApp);
    const firestore = getFirestore(firebaseApp);
    return { auth, firestore };
  }, [firebaseApp]);

  return (
    <FirebaseProvider
      firebaseApp={firebaseApp}
      auth={providers.auth}
      firestore={providers.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
