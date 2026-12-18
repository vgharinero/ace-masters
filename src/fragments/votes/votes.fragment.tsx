import { Typography } from '@components/typography';
import { ComparedVote, Vote } from '@components/vote';
import { getDecodedToken } from '@firebase/auth/server';
import type { Votes as TVotes } from '@firebase/firestore/dto';
import { get, select } from '@firebase/firestore/server';
import { CompactVotes } from '@fragments/votes/votes.compact';
import { isWithoutVotes, type VotesProps } from './votes.types';

export const ComparedVotes = async (props: VotesProps) => {
  let votes: TVotes;
  if (isWithoutVotes(props)) {
    votes = (await get(`users/${props.uid}/votes/${props.year}/tour`, props.tid)) ?? {
      id: props.tid,
      winner: {},
      finalist: {},
      semifinalists: {},
    };
  } else {
    votes = props.votes;
  }

  const user = await select('users', props.uid, ['nickname']);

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

export const Votes = async (props: VotesProps) => {
  let votes: TVotes;
  if (isWithoutVotes(props)) {
    votes = (await get(`users/${props.uid}/votes/${props.year}/tour`, props.tid)) ?? {
      id: props.tid,
      winner: {},
      finalist: {},
      semifinalists: {},
    };
  } else {
    votes = props.votes;
  }

  let name = props.title;
  if (name === undefined) {
    const { uid: userUid } = await getDecodedToken();
    if (props.uid === userUid) {
      name = 'Mis votaciones';
    } else {
      const user = await select('users', props.uid, ['nickname']);
      name = user?.nickname;
    }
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

  return props.compact ? <CompactVotes>{content}</CompactVotes> : <div className="w-full rounded-m border-width-m border-low">{content}</div>;
};
