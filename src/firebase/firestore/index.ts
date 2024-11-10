import { getFirebaseApp } from '@ace/firebase';
import { Entity } from '@ace/firebase/firestore/types';
import { doc, getDoc, getFirestore } from 'firebase/firestore';

export const firestore = getFirestore(getFirebaseApp());

export const get = async <E extends Entity>(path: string, id: string): Promise<Optional<E>> => {
  const ref = doc(firestore, path, id);
  const entityDoc = await getDoc(ref);

  if (entityDoc.exists()) {
    // TODO: check schema with zod
    return entityDoc.data() as E;
  }

  return undefined;
};
