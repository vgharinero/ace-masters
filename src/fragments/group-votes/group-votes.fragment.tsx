import { Votes } from '@fragments/votes';
import { keys } from '@shared/object';
import type { GroupVotesProps } from './group-votes.types';

export const GroupVotes = async ({ users, tid, year }: GroupVotesProps) => (
  <div className="flex flex-col gap-layout-03 flex-grow mb-layout-06">
    {keys(users).map((uid) => (
      <Votes key={uid} uid={uid} tid={tid} year={year} compact />
    ))}
  </div>
);
