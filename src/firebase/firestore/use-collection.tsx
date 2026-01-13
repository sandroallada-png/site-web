'use client';
import { useCollection as useFirestoreCollection } from 'react-firebase-hooks/firestore';
import type { DocumentData, Query } from 'firebase/firestore';
import { useMemo } from 'react';

export function useCollection<T = DocumentData>(query: Query<T> | null) {
  const [snapshot, loading, error] = useFirestoreCollection(query, {
    snapshotListenOptions: {
      includeMetadataChanges: true,
    },
  });

  const data = useMemo(() => {
    if (!snapshot) {
      return undefined;
    }
    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return { id: doc.id, ...data } as T & { id: string };
    });
  }, [snapshot]);

  return { data, loading, error };
}
