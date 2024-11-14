'use server';

import { getFirebaseAdminApp } from '@firebase/server';
import * as admin from 'firebase-admin';
import { getFirestore } from 'firebase-admin/firestore';
import type { Routes, UpdateData } from './types';

let firestoreInstance: Nullable<admin.firestore.Firestore> = null;
const getFirestoreInstance = () => {
  if (!firestoreInstance) {
    firestoreInstance = getFirestore(getFirebaseAdminApp());
  }

  return firestoreInstance;
};

export const get = async <K extends keyof Routes>(route: K, id: string): Promise<Optional<Routes[K]>> => {
  const ref = getFirestoreInstance().collection(route).doc(id);
  const docSnapshot = await ref.get();

  if (docSnapshot.exists) {
    return docSnapshot.data() as Routes[K];
  }

  return undefined;
};

export const getAll = async <K extends keyof Routes>(route: K): Promise<Routes[K][]> => {
  const ref = getFirestoreInstance().collection(route);
  const querySnapshot = await ref.get();
  const docsArray: Routes[K][] = [];

  querySnapshot.forEach((doc) => {
    docsArray.push(doc.data() as Routes[K]);
  });

  return docsArray;
};

export const exists = async <K extends keyof Routes>(route: K, id: string): Promise<boolean> => {
  const ref = getFirestoreInstance().collection(route).doc(id);
  const docSnapshot = await ref.get();
  return docSnapshot.exists;
};

export const set = async <K extends keyof Routes>(route: K, id: string, data: Routes[K]): Promise<void> => {
  const ref = getFirestoreInstance().collection(route).doc(id);
  await ref.set(data);
};

export const add = async <K extends keyof Routes>(route: K, data: Routes[K]): Promise<string> => {
  const ref = getFirestoreInstance().collection(route);
  const docRef = await ref.add(data);

  await docRef.update({ id: docRef.id });

  return docRef.id;
};

export const update = async <K extends keyof Routes>(route: K, id: string, data: UpdateData<Routes[K]>) => {
  const ref = getFirestoreInstance().collection(route).doc(id);
  await ref.update(data);
};

export const remove = async <K extends keyof Routes>(route: K, id: string): Promise<void> => {
  const ref = getFirestoreInstance().collection(route).doc(id);
  await ref.delete();
};

export const queryDocs = async <K extends keyof Routes>(
  route: K,
  field: string,
  operator: FirebaseFirestore.WhereFilterOp,
  value: unknown,
): Promise<Routes[K][]> => {
  const ref = getFirestoreInstance().collection(route);
  const query = ref.where(field, operator, value);
  const querySnapshot = await query.get();
  const docsArray: Routes[K][] = [];

  querySnapshot.forEach((doc) => {
    docsArray.push(doc.data() as Routes[K]);
  });

  return docsArray;
};
