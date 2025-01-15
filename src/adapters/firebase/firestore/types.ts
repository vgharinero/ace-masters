import type { FieldValue } from 'firebase/firestore';
import type { FirestoreUser, Group, Message, Tournament, Votes } from './dto';

type VotesRoute = `users/${string}/votes/${number}/tour`;
type MessagesRoute = `users/${string}/messages`;
type TournamentRoute = `tournaments/${number}/tour`;

export type Route = 'users' | MessagesRoute | VotesRoute | 'groups' | TournamentRoute;

export type RouteMapping<R extends Route> = {
  users: FirestoreUser;
  [key: MessagesRoute]: Message;
  [key: VotesRoute]: Votes;
  groups: Group;
  [key: TournamentRoute]: Tournament;
}[R];

export type Get<R extends Route> = (route: R, id: string) => Promise<Optional<RouteMapping<R>>>;

export type UpdateData<T> = Partial<{
  [K in keyof T]: T[K] extends object ? UpdateData<T[K]> | FieldValue : T[K] | FieldValue;
}>;
