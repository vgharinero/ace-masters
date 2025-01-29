import { Typography } from '@components/typography';
import { Vote, VoteWithResult } from '@components/vote';
import { getDecodedToken } from '@firebase/auth/server';
import { get, select } from '@firebase/firestore/server';
import { CompactVotes } from '@fragments/votes/votes.compact';
import type { VotesProps } from './votes.types';

export const VotesWithResults = async ({ tid, year, uid }: VotesProps) => {
  const votes = (await get(`users/${uid}/votes/${year}/tour`, tid)) ?? {
    id: tid,
    winner: {},
    finalist: {},
    semifinalists: {},
  };

  // INFO: Should be fixed in crawler
  // if (!votes.winner.actual) {
  //   const tournament = await select(`tournaments/${year}/tour`, tid, ['results']);
  //   if (tournament && tournament.results) {
  //     votes.winner.actual = tournament.results.winner;
  //     votes.finalist.actual = tournament.results.finalist;
  //     votes.semifinalists[0].actual = tournament.results.semifinalists[0];
  //     votes.semifinalists[1].actual = tournament.results.semifinalists[1];
  //     await freezeResults({ tid, year, votes });
  //   }
  // }

  const user = await select('users', uid, ['nickname']);

  return (
    <div className="flex flex-col gap-layout-03">
      <div className="flex justify-between">
        <Typography variant="label" size="L">
          {user?.nickname}
        </Typography>

        <Typography variant="label" size="L">
          {votes.points ?? 0} puntos
        </Typography>
      </div>
      <VoteWithResult header="Ganador" vote={votes.winner} />
      <VoteWithResult header="Finalista" vote={votes.finalist} />
      <VoteWithResult header="Semifinalistas" vote={votes.semifinalists} />
    </div>
  );
};

export const Votes = async ({ tid, year, uid, compact }: VotesProps) => {
  const votes = (await get(`users/${uid}/votes/${year}/tour`, tid)) ?? {
    id: tid,
    winner: {},
    finalist: {},
    semifinalists: {},
  };

  let name;
  const { uid: userUid } = await getDecodedToken();
  if (uid === userUid) {
    name = 'Mis votaciones';
  } else {
    const user = await select('users', uid, ['nickname']);
    name = user?.nickname;
  }

  const content = (
    <div className="flex flex-col gap-layout-02 bg-background-base rounded-m p-layout-04">
      <Typography variant="label" size="L">
        {name}
      </Typography>
      <div>
        <Vote header="Ganador" vote={votes.winner} />
        <Vote header="Finalista" vote={votes.finalist} />
        <Vote header="Semifinalistas" vote={votes.semifinalists} />
      </div>
    </div>
  );

  return compact ? <CompactVotes>{content}</CompactVotes> : <div className="w-full rounded-m border-width-m border-low">{content}</div>;
};
