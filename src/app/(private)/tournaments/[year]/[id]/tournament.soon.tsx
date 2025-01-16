import { Button } from '@components/button';
import { select } from '@firebase/firestore/server';
import { WithModal } from '@fragments/modal';
import { Votes } from '@fragments/votes';
import type { ReactNode } from 'react';
import { VoteForm } from './tournament.forms';

export const TournamentSoon = async ({ tid, uid, year, title, subtitle }: { tid: string; uid: string; year: number; title: string; subtitle: ReactNode }) => {
  const tournament = await select(`tournaments/${year}/tour`, tid, ['players']);
  if (!tournament?.players) {
    return null;
  }

  return (
    <div className="w-full flex flex-col items-center gap-layout-08">
      <Votes tid={tid} uid={uid} year={year} />
      <WithModal
        position={['top-0']}
        animated="bottom_top"
        content={<VoteForm tid={tid} year={year} title={title} subtitle={subtitle} players={tournament.players} />}
        closeIcon
      >
        <Button label="Comenzar votación" width="hug" />
      </WithModal>
    </div>
  );
};
