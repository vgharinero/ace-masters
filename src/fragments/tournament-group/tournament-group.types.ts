import type { TournamentState } from '@components/tournament-card';
import type { Tournament } from '@firebase/firestore/types';

export type TournamentGroupProps = {
  label?: string;
  tournaments: Tournament[];
  state: TournamentState;
};
