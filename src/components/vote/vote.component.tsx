import { Typography } from '@components/typography';
import { mapVoteToArray } from './vote.mapper';
import type { VoteHeader, VoteProps } from './vote.types';

const MEDALS: Record<VoteHeader, [emoji: string, basePoints: number]> = {
  Ganador: ['🏆', 3],
  Finalista: ['🥈', 2],
  Semifinalistas: ['🥉', 1],
  'Más aces': ['🥉', 1],
  'Más dobles faltas': ['🥉', 1],
};

/** One medal per base points won, so bigger tournaments show more of them. */
const getMedals = (header: VoteHeader, points: number) => {
  const [emoji, base] = MEDALS[header];
  return emoji.repeat(Math.max(0, Math.round(points / base)));
};

export const ComparedVote = async ({ header, vote }: VoteProps) => {
  const votesList = mapVoteToArray(vote);

  return (
    <div className="flex flex-col p-layout-04 bg-background-base rounded-m gap-layout-02 border-width-m border-low">
      <div className="flex justify-between items-start">
        <Typography variant="label" size="L">
          {header}
        </Typography>
        <div className="max-w-[110px] text-right">
          <Typography variant="label" size="L">
            {getMedals(header, vote.points!)}
          </Typography>
        </div>
      </div>
      <div className="flex flex-col p-layout-02">
        <Typography>Oficial</Typography>
        {votesList.map((v) => (
          <Typography key={`actual-${v.actual}`} variant="body" size="L" color="text-content-mid">
            {v.actual}
          </Typography>
        ))}
      </div>
      <div className="flex flex-col p-layout-02 bg-background-base-alt rounded-s">
        <Typography>Predicción</Typography>
        {votesList.map((v) => (
          <Typography key={`prediction-${v.actual}`}>{v.nickname || v.draw_name}</Typography>
        ))}
      </div>
    </div>
  );
};

export const Vote = async ({ header, vote }: VoteProps) => {
  const votesList = mapVoteToArray(vote);
  const showPoints = votesList.every((v) => v.actual) && vote.points !== undefined && vote.points > 0;

  return (
    <div className="flex flex-col border-b-width-m border-low py-layout-02 last:border-none">
      <div className="flex justify-between items-center">
        <div>
          <Typography variant="label" size="L">
            {header}
          </Typography>
          {votesList.map((v, i) => (
            <Typography key={`${i}${v.nickname}${v.draw_name}`} color="text-content-mid">
              {v.nickname || v.draw_name}
            </Typography>
          ))}
        </div>
        {showPoints && (
          <div className="max-w-[110px]">
            <Typography variant="label" size="L">
              {getMedals(header, vote.points!)}
            </Typography>
          </div>
        )}
      </div>
    </div>
  );
};
