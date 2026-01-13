'use client';
import { useMemo } from 'react';
import type { Query, DocumentReference } from 'firebase/firestore';

export * from './provider';
export { initializeFirebase } from './init';
export { FirebaseClientProvider } from './client-provider';
export { useCollection } from './firestore/use-collection';
export { useDoc } from './firestore/use-doc';
export { useUser, type User } from './auth/use-user';

export const useMemoFirebase = (
  factory: () => Query | DocumentReference | null,
  deps: React.DependencyList
) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(factory, deps);
};
