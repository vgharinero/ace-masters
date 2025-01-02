import type { FieldValue } from 'firebase/firestore';
import type { FirestoreUser, Group, Tournament } from './dto';

type TournamentRoute = `tournaments/${number}/tour`;

export type Route = 'users' | 'groups' | TournamentRoute;

export type RouteMapping<R extends Route> = {
  users: FirestoreUser;
  groups: Group;
  [key: TournamentRoute]: Tournament;
}[R];

export type Get<R extends Route> = (route: R, id: string) => Promise<Optional<RouteMapping<R>>>;

export type UpdateData<T> = Partial<{
  [K in keyof T]: T[K] extends object ? UpdateData<T[K]> | FieldValue : T[K] | FieldValue;
}>;
