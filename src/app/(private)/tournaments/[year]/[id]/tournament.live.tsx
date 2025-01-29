import { Votes } from '@fragments/votes';
import { VotesSections } from './votes.section';

export const TournamentLive = async ({ tid, uid, year }: { tid: string; uid: string; year: number }) => {
  return (
    <div className="max-h-full">
      <div className="flex flex-col gap-layout-04">
        <Votes tid={tid} uid={uid} year={year} />
        <div className="w-full border-width-m border-low" />
        <VotesSections tid={tid} uid={uid} year={year} />
      </div>
    </div>
  );
};
