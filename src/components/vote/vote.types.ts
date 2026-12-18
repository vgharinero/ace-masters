import type { MultipleVote, Vote } from '@firebase/firestore/dto';

export type VoteHeader = 'Ganador' | 'Finalista' | 'Semifinalistas' | 'Más aces' | 'Más dobles faltas';

export type VoteProps = {
  header: VoteHeader;
  vote: Vote | MultipleVote;
};
