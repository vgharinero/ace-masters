import { Typography } from '@components/typography';
import { mapVoteToArray } from './vote.mapper';
import type { VoteProps } from './vote.types';

export const VoteWithResult = async ({ header, vote }: VoteProps) => {
  const votesList = mapVoteToArray(vote);

  return (
    <div className="flex flex-col p-layout-04 bg-background-base rounded-m gap-layout-02 border-width-m border-low">
      <Typography variant="label" size="L">
        {header}
      </Typography>
      <div className="flex flex-col p-layout-02">
        <Typography>Oficial</Typography>
        {votesList.map((v) => (
          <Typography key={v.actual} variant="body" size="L" color="text-content-mid">
            {v.actual}
          </Typography>
        ))}
      </div>
      <div className="flex flex-col p-layout-02 bg-background-base-alt rounded-s">
        <Typography>Predicción</Typography>
        {votesList.map((v) => (
          <Typography key={v.actual}>{v.nickname || v.draw_name}</Typography>
        ))}
      </div>
    </div>
  );
};

export const Vote = async ({ header, vote }: VoteProps) => {
  const votesList = mapVoteToArray(vote);

  return (
    <div className="flex flex-col border-b-width-m border-low py-layout-02 last:border-none">
      <Typography variant="label" size="L">
        {header}
      </Typography>
      {votesList.map((v, i) => (
        <Typography key={`${i}${v.nickname}${v.draw_name}`} color="text-content-mid">
          {v.nickname || v.draw_name}
        </Typography>
      ))}
    </div>
  );
};
