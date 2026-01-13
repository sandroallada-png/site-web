'use client';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore }from 'firebase/firestore';
import type { PropsWithChildren } from 'react';
import { useEffect, useState } from 'react';
import { FirebaseProvider } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase/init';
import type { FirebaseApp } from 'firebase/app';

type FirebaseClientProviderProps = PropsWithChildren<{}>;

export function FirebaseClientProvider({
  children,
}: FirebaseClientProviderProps) {
  const [instances, setInstances] = useState<{
    firebaseApp: FirebaseApp;
    auth: Auth;
    firestore: Firestore;
  } | null>(null);

  useEffect(() => {
    const app = initializeFirebase();
    const auth = getAuth(app);
    const firestore = getFirestore(app);
    setInstances({ firebaseApp: app, auth, firestore });
  }, []);

  if (!instances) {
    // Affichez un loader ou null pendant que Firebase s'initialise
    // pour éviter d'utiliser des hooks avec des instances non définies.
    return null;
  }

  return (
    <FirebaseProvider
      firebaseApp={instances.firebaseApp}
      auth={instances.auth}
      firestore={instances.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
