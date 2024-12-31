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
  type WithFieldValue,
} from 'firebase/firestore';
import type { Route, RouteMapping, UpdateData } from './types';

const log = buildClientLogger('Firebase.Firestore.Client');

let firestoreInstance: Nullable<Firestore> = null;
const getFirestoreInstance = () => {
  if (!firestoreInstance) {
    firestoreInstance = getFirestore(getFirebaseClientApp());
  }

  return firestoreInstance;
};

export const get = async <R extends Route>(route: R, id: string): Promise<Optional<RouteMapping<R>>> => {
  log(`Getting ${route}/${id}`);
  const ref = doc(getFirestoreInstance(), route, id);
  const entityDoc = await getDoc(ref);

  if (entityDoc.exists()) {
    log('Got it!');
    return entityDoc.data() as RouteMapping<typeof route>;
  }

  log('It does not exist');
  return undefined;
};

export const getAll = async <R extends Route>(route: R): Promise<RouteMapping<R>[]> => {
  log(`Getting all in ${route}`);

  const ref = collection(getFirestoreInstance(), route);
  const querySnapshot = await getDocs(ref);
  const docsArray: RouteMapping<R>[] = [];
  querySnapshot.forEach((doc) => docsArray.push(doc.data() as RouteMapping<R>));
  log(`Got ${docsArray.length} docs!`);

  return docsArray;
};

export const exists = async <R extends Route>(route: R, id: string): Promise<boolean> => {
  log(`Does ${route}/${id} exists?`);

  const ref = doc(getFirestoreInstance(), route, id);
  const docSnapshot = await getDoc(ref);
  log(docSnapshot.exists() ? 'Yes' : 'No');

  return docSnapshot.exists();
};

export const set = async <R extends Route>(route: R, id: string, data: RouteMapping<R>): Promise<void> => {
  log(`Set doc in ${route}/${id}`);

  const ref = doc(getFirestoreInstance(), route, id);
  await setDoc(ref, data);
  log(`Done!`);
};

export const add = async <R extends Route>(route: R, data: RouteMapping<R>): Promise<string> => {
  log(`Add new doc in ${route}`);

  const ref = collection(getFirestoreInstance(), route);
  const docRef = await addDoc(ref, data);
  log(`Done! id=${docRef.id}`);

  await updateDoc(docRef, { id: docRef.id });
  log(`Doc's been enriched with id`);

  return docRef.id;
};

export const update = async <R extends Route>(route: R, id: string, data: UpdateData<RouteMapping<R>>) => {
  const ref = doc(getFirestoreInstance(), route, id);
  await updateDoc(ref, data as WithFieldValue<RouteMapping<R>>);
};

export const remove = async <R extends Route>(route: R, id: string): Promise<void> => {
  const ref = doc(getFirestoreInstance(), route, id);
  await deleteDoc(ref);
};

export const queryDocs = async <R extends Route>(route: R, constraints: QueryConstraint[]): Promise<RouteMapping<R>[]> => {
  const ref = collection(getFirestoreInstance(), route);
  const q = query(ref, ...constraints);
  const querySnapshot = await getDocs(q);
  const docsArray: RouteMapping<R>[] = [];

  querySnapshot.forEach((doc) => {
    docsArray.push(doc.data() as RouteMapping<R>);
  });

  return docsArray;
};

// Client exclusive
export const observe = <R extends Route>(route: R, id: string, callback: (data: Optional<RouteMapping<R>>) => void) => {
  log(`Observing ${route}/${id}`);
  const ref = doc(getFirestoreInstance(), route, id);

  const unsubscribe = onSnapshot(
    ref,
    (docSnapshot) => {
      if (docSnapshot.exists()) {
        callback(docSnapshot.data() as RouteMapping<R>);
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

export const observeCollection = <R extends Route>(route: R, callback: (data: RouteMapping<R>[]) => void) => {
  const ref = collection(getFirestoreInstance(), route);

  const unsubscribe = onSnapshot(
    ref,
    (querySnapshot) => {
      const docsArray: RouteMapping<R>[] = [];
      querySnapshot.forEach((doc) => {
        docsArray.push(doc.data() as RouteMapping<R>);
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
