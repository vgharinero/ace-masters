'use client';

import { getFirebaseClientApp } from '@firebase/client';
import { buildClientLogger } from '@shared/logger';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  Firestore,
  getDoc,
  getDocs,
  getFirestore,
  onSnapshot,
  query,
  QueryConstraint,
  setDoc,
  updateDoc,
  type UpdateData,
  type WithFieldValue,
} from 'firebase/firestore';
import type { Routes } from './types';

const log = buildClientLogger('Firebase.Firestore.Client');

let firestoreInstance: Nullable<Firestore> = null;
const getFirestoreInstance = () => {
  if (!firestoreInstance) {
    firestoreInstance = getFirestore(getFirebaseClientApp());
  }

  return firestoreInstance;
};

export const get = async <K extends keyof Routes>(route: keyof Routes, id: string): Promise<Optional<Routes[K]>> => {
  log(`Getting ${route}/${id}`);
  const ref = doc(getFirestoreInstance(), route, id);
  const entityDoc = await getDoc(ref);

  if (entityDoc.exists()) {
    log('Got it!');
    return entityDoc.data() as Routes[K];
  }

  log('It does not exist');
  return undefined;
};

export const getAll = async <K extends keyof Routes>(route: K): Promise<Routes[K][]> => {
  log(`Getting all in ${route}`);

  const ref = collection(getFirestoreInstance(), route);
  const querySnapshot = await getDocs(ref);
  const docsArray: Routes[K][] = [];
  querySnapshot.forEach((doc) => docsArray.push(doc.data() as Routes[K]));
  log(`Got ${docsArray.length} docs!`);

  return docsArray;
};

export const exists = async <K extends keyof Routes>(route: K, id: string): Promise<boolean> => {
  log(`Does ${route}/${id} exists?`);

  const ref = doc(getFirestoreInstance(), route, id);
  const docSnapshot = await getDoc(ref);
  log(docSnapshot.exists() ? 'Yes' : 'No');

  return docSnapshot.exists();
};

export const set = async <K extends keyof Routes>(route: K, id: string, data: Routes[K]): Promise<void> => {
  log(`Set doc in ${route}/${id}`);

  const ref = doc(getFirestoreInstance(), route, id);
  await setDoc(ref, data);
  log(`Done!`);
};

export const add = async <K extends keyof Routes>(route: K, data: Routes[K]): Promise<string> => {
  log(`Add new doc in ${route}`);

  const ref = collection(getFirestoreInstance(), route);
  const docRef = await addDoc(ref, data);
  log(`Done! id=${docRef.id}`);

  await updateDoc(docRef, { id: docRef.id });
  log(`Doc's been enriched with id`);

  return docRef.id;
};

export const update = async <K extends keyof Routes>(route: K, id: string, data: UpdateData<Routes[K]>) => {
  const ref = doc(getFirestoreInstance(), route, id);
  await updateDoc(ref, data as WithFieldValue<Routes[K]>);
};

export const remove = async <K extends keyof Routes>(route: K, id: string): Promise<void> => {
  const ref = doc(getFirestoreInstance(), route, id);
  await deleteDoc(ref);
};

export const queryDocs = async <K extends keyof Routes>(route: K, constraints: QueryConstraint[]): Promise<Routes[K][]> => {
  const ref = collection(getFirestoreInstance(), route);
  const q = query(ref, ...constraints);
  const querySnapshot = await getDocs(q);
  const docsArray: Routes[K][] = [];

  querySnapshot.forEach((doc) => {
    docsArray.push(doc.data() as Routes[K]);
  });

  return docsArray;
};

// Client exclusive
export const observe = <K extends keyof Routes>(route: K, id: string, callback: (data: Optional<Routes[K]>) => void) => {
  log(`Observing ${route}/${id}`);
  const ref = doc(getFirestoreInstance(), route, id);

  const unsubscribe = onSnapshot(
    ref,
    (docSnapshot) => {
      if (docSnapshot.exists()) {
        callback(docSnapshot.data() as Routes[K]);
      } else {
        log('The observed doc does not exist', 'warn');
        callback(undefined);
      }
    },
    (error) => {
      if (error.code === 'permission-denied') {
        log('Unsubscribing due to insufficient permissions', 'warn');
        unsubscribe();
      }
      callback(undefined);
    },
  );

  return unsubscribe;
};

export const observeCollection = <K extends keyof Routes>(route: K, callback: (data: Routes[K][]) => void) => {
  const ref = collection(getFirestoreInstance(), route);

  const unsubscribe = onSnapshot(
    ref,
    (querySnapshot) => {
      const docsArray: Routes[K][] = [];
      querySnapshot.forEach((doc) => {
        docsArray.push(doc.data() as Routes[K]);
      });
      callback(docsArray);
    },
    (error) => {
      if (error.code === 'permission-denied') {
        log('Unsubscribing due to insufficient permissions', 'warn');
        unsubscribe();
      }
      callback([]);
    },
  );

  return unsubscribe;
};
