'use client';
import { useDocument as useFirestoreDocument } from 'react-firebase-hooks/firestore';
import type { DocumentData, DocumentReference } from 'firebase/firestore';
import { useMemo } from 'react';

export function useDoc<T = DocumentData>(docRef: DocumentReference<T> | null) {
  const [snapshot, loading, error] = useFirestoreDocument(docRef, {
    snapshotListenOptions: {
      includeMetadataChanges: true,
    },
  });

  const data = useMemo(() => {
    if (!snapshot) {
      return undefined;
    }
    const data = snapshot.data();
    if (!data) {
      return undefined;
    }
    return { ...data, id: snapshot.id } as T & { id: string };
  }, [snapshot]);

  return { data, loading, error };
}
