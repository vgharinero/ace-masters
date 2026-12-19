import type { Votes } from '@firebase/firestore/dto';
import type { ReactNode } from 'react';

/** `title` replaces the default heading (the user's nickname, or "Mis votaciones" for the viewer). */
type BaseVotesProps = { compact?: boolean; uid: string; title?: ReactNode };
type WithoutVotes = BaseVotesProps & { tid: string; year: number; votes?: never };
type WithVotes = BaseVotesProps & { tid?: never; year?: never; votes: Votes };
export type VotesProps = WithoutVotes | WithVotes;

export const isWithoutVotes = (props: VotesProps): props is WithoutVotes => 'tid' in props && 'year' in props && 'uid' in props && !('votes' in props);
