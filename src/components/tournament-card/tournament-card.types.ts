import type { Tournament, TournamentState } from '@firebase/firestore/dto';

export type TournamentCardProps = {
  state: TournamentState;
  tournament: Tournament;
};
