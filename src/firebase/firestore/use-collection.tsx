'use client';
import { useCollection as useFirestoreCollection } from 'react-firebase-hooks/firestore';
import type { DocumentData, Query } from 'firebase/firestore';
import { useEffect, useMemo, useState } from 'react';

export function useCollection<T = DocumentData>(query: Query<T> | null) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  const [snapshot, loading, error] = useFirestoreCollection(isClient ? query : null, {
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

  return { data, loading: isClient ? loading : true, error };
}
