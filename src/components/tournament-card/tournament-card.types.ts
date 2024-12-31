import type { Tournament } from '@firebase/firestore/types';

export type TournamentState = 'old' | 'live' | 'soon' | 'next';

export type TournamentCardProps = {
  state: TournamentState;
  tournament: Tournament;
};
