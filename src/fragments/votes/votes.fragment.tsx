import { Typography } from '@components/typography';
import { Vote } from '@components/vote';
import { select, set, update } from '@firebase/firestore/server';
import type { VotesProps } from './votes.types';

export const Votes = async ({ tid, year, uid, votes }: VotesProps) => {
  if (!votes) {
    votes = {
      winner: {},
      finalist: {},
      semifinalists: [{}, {}],
    };
  }

  if (!votes.winner.actual) {
    const tournament = await select(`tournaments/${year}/tour`, tid, ['results']);
    if (tournament && tournament.results) {
      votes.winner.actual = tournament.results.winner;
      votes.finalist.actual = tournament.results.finalist;
      votes.semifinalists[0].actual = tournament.results.semifinalists[0];
      votes.semifinalists[1].actual = tournament.results.semifinalists[1];
      if (!votes.winner.draw_name) {
        await set(`users/${uid}/votes/${year}/tour`, tid, { ...votes });
      } else {
        await update(`users/${uid}/votes/${year}/tour`, tid, { ...votes });
      }
    }
  }

  const user = await select('users', uid, ['nickname']);

  return (
    <div className="flex flex-col gap-layout-03">
      <div className="flex justify-between">
        <Typography variant="label" size="L">
          {user?.nickname}
        </Typography>
        <Typography variant="label" size="L">
          0 puntos
        </Typography>
      </div>
      <Vote header="Ganador" vote={[votes.winner]} />
      <Vote header="Finalista" vote={[votes.finalist]} />
      <Vote header="Semifinalistas" vote={votes.semifinalists} />
    </div>
  );
};
