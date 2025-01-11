import type { Tournament, TournamentState } from '@firebase/firestore/dto';

export type TournamentGroupProps = {
  label?: string;
  tournaments: Tournament[];
  state: TournamentState;
};
