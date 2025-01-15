import type { Vote } from '@firebase/firestore/dto';

export type VoteProps = {
  header: 'Ganador' | 'Finalista' | 'Semifinalistas';
  vote: Vote[];
};

