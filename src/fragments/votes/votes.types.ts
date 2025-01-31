import type { Votes } from '@firebase/firestore/dto';

type WithoutVotes = { compact?: boolean; uid: string } & { tid: string; year: number; votes?: never };
type WithVotes = { compact?: boolean; uid: string } & { tid?: never; year?: never; votes: Votes };
export type VotesProps = WithoutVotes | WithVotes;

export const isWithoutVotes = (props: VotesProps): props is WithoutVotes => 'tid' in props && 'year' in props && 'uid' in props && !('votes' in props);
