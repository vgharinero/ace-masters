import type { GroupMembers } from '@firebase/firestore/dto';

export type GroupVotesProps = {
  users: GroupMembers;
  tid: string;
  year: number;
};
