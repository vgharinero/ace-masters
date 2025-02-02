import { Button } from '@components/button';
import { get, select } from '@firebase/firestore/server';
import { WithModal } from '@fragments/modal';
import { Votes } from '@fragments/votes';
import type { ReactNode } from 'react';
import { VoteForm } from './tournament.forms';

export const TournamentSoon = async ({ tid, uid, year, title, subtitle }: { tid: string; uid: string; year: number; title: string; subtitle: ReactNode }) => {
  const tournament = await select(`tournaments/${year}/tour`, tid, ['players']);
  if (!tournament?.players) {
    return null;
  }

  const votes = (await get(`users/${uid}/votes/${year}/tour`, tid)) ?? {
    id: tid,
    winner: {},
    finalist: {},
    semifinalists: {},
  };

  return (
    <div className="w-full flex flex-col items-center gap-layout-08">
      <Votes uid={uid} votes={votes} />
      <WithModal
        position={['top-0']}
        animated="bottom_top"
        content={<VoteForm tid={tid} year={year} title={title} subtitle={subtitle} players={tournament.players} votes={votes} />}
        closeIcon
        resetOnClose
      >
        <Button label={votes.winner.draw_name ? 'Editar votación' : 'Comenzar votación'} width="hug" />
      </WithModal>
    </div>
  );
};
