import type { FieldValue } from 'firebase/firestore';

export type Routes = {
  users: FirestoreUser;
};

export type UpdateData<T> = Partial<{
  [K in keyof T]: T[K] extends object ? UpdateData<T[K]> | FieldValue : T[K] | FieldValue;
}>;

type BaseEntity = {
  id: string;
};

export type Emblem = {
  title: string;
  description: string;
  icon: string;
};

export type Message = {
  content: string;
  user: string;
  reaction?: string;
};

export type FirestoreUser = BaseEntity & {
  fullname: string;
  nickname: string;
  avatar: string;
  email: string;
  emblems?: Emblem[];
  messages?: Record<number, Message[]>;
};
