'use server';

import { getFirebaseAdminApp } from '@firebase/server';
import { buildServerLogger } from '@shared/logger';
import * as admin from 'firebase-admin';
import { getFirestore } from 'firebase-admin/firestore';
import { unstable_cache } from 'next/cache';
import type { Route, RouteMapping, UpdateData } from './types';

const log = buildServerLogger('Firebase.Firestore');

let firestoreInstance: Nullable<admin.firestore.Firestore> = null;
const getFirestoreInstance = () => {
  if (!firestoreInstance) {
    firestoreInstance = getFirestore(getFirebaseAdminApp());
  }

  return firestoreInstance;
};

export const get = async <R extends Route>(route: R, id: string) => {
  return unstable_cache(
    async (route: R, id: string) => {
      log(`Getting ${route}/${id}`);
      const ref = getFirestoreInstance().collection(route).doc(id);
      const docSnapshot = await ref.get();

      if (docSnapshot.exists) {
        log(`Got ${route}/${id}!`);
        return docSnapshot.data() as RouteMapping<typeof route>;
      }

      log('It does not exist');
      return undefined;
    },
    [],
    { tags: [`firestore.get`, `${route}`, `${route}:${id}`], revalidate: 300 },
  )(route, id);
};

export const select = async <R extends Route, K extends Extract<keyof RouteMapping<R>, string>>(
  route: R,
  id: string,
  fields: K[],
): Promise<Optional<{ [Key in K]: RouteMapping<R>[Key] }>> => {
  return unstable_cache(
    async (route: R, id: string, fields: K[]) => {
      log(`Selecting ${fields.join(', ')} from ${route}/${id}`);
      const ref = getFirestoreInstance().collection(route).where('id', '==', id);
      const docSnapshot = await ref.select(...fields).get();

      if (!docSnapshot.empty) {
        log(`Got ${fields.join(', ')} from ${route}/${id}!`);
        return fields.reduce(
          (acc, field) => {
            acc[field] = docSnapshot.docs[0].get(field);
            return acc;
          },
          {} as { [Key in K]: RouteMapping<R>[Key] },
        );
      }

      log('It does not exist');
      return undefined;
    },
    [],
    { tags: [`firestore.select`, `${route}`, `${route}:${id}`, ...fields.map((field) => `${route}:${id}:${String(field)}`)], revalidate: 300 },
  )(route, id, fields);
};

export const getAll = async <R extends Route>(route: R): Promise<RouteMapping<R>[]> => {
  return unstable_cache(
    async (route) => {
      log(`Getting all in ${route}`);
      const ref = getFirestoreInstance().collection(route);
      const querySnapshot = await ref.get();
      const docsArray: RouteMapping<R>[] = [];

      querySnapshot.forEach((doc) => docsArray.push(doc.data() as RouteMapping<R>));
      log(`Got ${docsArray.length} docs in ${route}!`);

      return docsArray;
    },
    [],
    { tags: [`firestore.getAll`, `${route}`], revalidate: 300 },
  )(route);
};

export const getLast = async <R extends Route>(route: R, orderBy: keyof RouteMapping<R>, number: number): Promise<RouteMapping<R>[]> => {
  return unstable_cache(
    async (route, orderBy, number) => {
      log(`Getting last ${number} ordered by ${orderBy} in ${route}`);
      const ref = getFirestoreInstance().collection(route);
      const querySnapshot = await ref.orderBy(orderBy, 'desc').limit(number).get();
      const docsArray: RouteMapping<R>[] = [];

      querySnapshot.forEach((doc) => docsArray.push(doc.data() as RouteMapping<R>));
      log(`Got last ${docsArray.length} docs in ${route}!`);

      return docsArray;
    },
    [],
    { tags: [`firestore.getLast`, `${route}`], revalidate: 300 },
  )(route, orderBy, number);
};

export const selectAll = async <R extends Route, K extends Extract<keyof RouteMapping<R>, string>>(
  route: R,
  fields: K[],
): Promise<Optional<{ [Key in K]: RouteMapping<R>[Key] }[]>> => {
  return unstable_cache(
    async (route: R, fields: K[]) => {
      log(`Selecting ${fields.join(', ')} from all documents in ${route}`);
      const ref = getFirestoreInstance().collection(route);
      const querySnapshot = await ref.select(...fields).get();

      if (!querySnapshot.empty) {
        log(`Got ${fields.join(', ')} from all documents in ${route}`);
        return querySnapshot.docs.map((doc) =>
          fields.reduce(
            (acc, field) => {
              acc[field] = doc.get(field);
              return acc;
            },
            {} as { [Key in K]: RouteMapping<R>[Key] },
          ),
        );
      }

      log('No documents found');
      return undefined;
    },
    [],
    { tags: [`firestore.selectAll`, `${route}`, ...fields.map((field) => `${route}:${field}`)], revalidate: 300 },
  )(route, fields);
};

/** Seasons with tournaments, most recent first. Season documents only hold the `tour` subcollection, so they are listed even if empty. */
export const getSeasons = async (): Promise<number[]> => {
  return unstable_cache(
    async () => {
      log('Listing seasons');
      const refs = await getFirestoreInstance().collection('tournaments').listDocuments();
      return refs
        .map((ref) => Number(ref.id))
        .filter(Number.isInteger)
        .sort((a, b) => b - a);
    },
    ['seasons'],
    { tags: ['firestore.seasons', 'tournaments'], revalidate: 3600 },
  )();
};

/** Uncached read, for authorization checks that must not rely on stale data. */
export const getFresh = async <R extends Route>(route: R, id: string): Promise<Optional<RouteMapping<R>>> => {
  log(`Getting (uncached) ${route}/${id}`);
  const docSnapshot = await getFirestoreInstance().collection(route).doc(id).get();
  return docSnapshot.exists ? (docSnapshot.data() as RouteMapping<R>) : undefined;
};

export const exists = async <R extends Route>(route: R, id: string): Promise<boolean> => {
  const ref = getFirestoreInstance().collection(route).doc(id);
  const docSnapshot = await ref.get();
  return docSnapshot.exists;
};

export const set = async <R extends Route>(route: R, id: string, data: RouteMapping<R>): Promise<void> => {
  log(`Setting ${route}/${id}`);
  const ref = getFirestoreInstance().collection(route).doc(id);

  await ref.set(data);
  log(`Set ${route}/${id}!`);
};

export const add = async <R extends Route>(route: R, data: Omit<RouteMapping<R>, 'id'>): Promise<string> => {
  log(`Adding new doc to ${route}`);
  const ref = getFirestoreInstance().collection(route);
  const docRef = await ref.add(data);

  await docRef.update({ id: docRef.id });
  log(`Added new doc in ${route} with id=${docRef.id}`);

  return docRef.id;
};

export const update = async <R extends Route>(route: R, id: string, data: UpdateData<RouteMapping<R>>) => {
  log(`Updating ${route}/${id}`);
  const ref = getFirestoreInstance().collection(route).doc(id);

  await ref.update(data);
  log(`Updated ${route}/${id}!`);
};

export const remove = async <R extends Route>(route: R, id: string): Promise<void> => {
  log(`Removing ${route}/${id}`);
  const ref = getFirestoreInstance().collection(route).doc(id);

  await ref.delete();
  log(`Removed ${route}/${id}!`);
};
