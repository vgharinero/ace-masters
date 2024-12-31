import type { FieldValue } from 'firebase/firestore';

type TournamentRoute = `tournaments/${number}/tour`;

export type Route = 'users' | TournamentRoute;

export type RouteMapping<R extends Route> = {
  users: FirestoreUser;
  [key: TournamentRoute]: Tournament;
}[R];

export type Get<R extends Route> = (route: R, id: string) => Promise<Optional<RouteMapping<R>>>;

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

export type Tournament = BaseEntity & {
  name: string;
  country: string;
  cities: string[];
  flag: string;
  start: number;
  end: number;
  surface: string;
  type: string;
  outdoor: boolean;
};
