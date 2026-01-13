'use client';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import type { PropsWithChildren } from 'react';
import { useMemo } from 'react';
import { FirebaseProvider } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase/init';

type FirebaseClientProviderProps = PropsWithChildren<{}>;

export function FirebaseClientProvider({
  children,
}: FirebaseClientProviderProps) {
  const firebaseApp = useMemo(() => initializeFirebase(), []);
  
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
