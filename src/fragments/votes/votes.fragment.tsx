import { Typography } from '@components/typography';
import { ComparedVote, Vote } from '@components/vote';
import { getDecodedToken } from '@firebase/auth/server';
import { get, select } from '@firebase/firestore/server';
import { CompactVotes } from '@fragments/votes/votes.compact';
import type { VotesProps } from './votes.types';

export const ComparedVotes = async ({ tid, year, uid }: VotesProps) => {
  const votes = (await get(`users/${uid}/votes/${year}/tour`, tid)) ?? {
    id: tid,
    winner: {},
    finalist: {},
    semifinalists: {},
  };

  const user = await select('users', uid, ['nickname']);

  return (
    <div className="flex flex-col gap-layout-03 overflow-y-clip min-h-0">
      <div className="flex justify-between">
        <Typography variant="label" size="L">
          {user?.nickname}
        </Typography>
        <Typography variant="label" size="L">
          {votes.points ?? 0} puntos
        </Typography>
      </div>
      <div className="flex-grow flex flex-col gap-layout-03 overflow-y-auto scrollbar-none pb-layout-04">
        <ComparedVote header="Ganador" vote={votes.winner} />
        <ComparedVote header="Finalista" vote={votes.finalist} />
        <ComparedVote header="Semifinalistas" vote={votes.semifinalists} />
      </div>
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

  const showPoints = votes.winner.actual;

  const content = (
    <div className="flex flex-col gap-layout-02 bg-background-base rounded-m p-layout-04">
      <div className="flex justify-between">
        <Typography variant="label" size="L">
          {name}
        </Typography>
        {showPoints && (
          <Typography variant="label" size="L">
            {votes.points ?? 0} puntos
          </Typography>
        )}
      </div>
      <div>
        <Vote header="Ganador" vote={votes.winner} />
        <Vote header="Finalista" vote={votes.finalist} />
        <Vote header="Semifinalistas" vote={votes.semifinalists} />
      </div>
    </div>
  );

  return compact ? <CompactVotes>{content}</CompactVotes> : <div className="w-full rounded-m border-width-m border-low">{content}</div>;
};
