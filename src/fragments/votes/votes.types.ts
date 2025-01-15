import type { Votes } from "@firebase/firestore/dto";

export type VotesProps = {
  tid: string;
  year: number;
  uid: string;
  votes?: Votes;
};
