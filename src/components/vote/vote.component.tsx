import { Typography } from '@components/typography';
import type { VoteProps } from './vote.types';

export const VoteWithResult = async ({ header, vote }: VoteProps) => (
  <div className="flex flex-col p-layout-04 bg-background-base rounded-m gap-layout-02 border-width-m border-low">
    <Typography variant="label" size="L">
      {header}
    </Typography>
    <div className="flex flex-col p-layout-02">
      <Typography>Oficial</Typography>
      {vote.map((v) => (
        <Typography key={v.actual} variant="body" size="L" color="text-content-mid">
          {v.actual}
        </Typography>
      ))}
    </div>
    <div className="flex flex-col p-layout-02 bg-background-base-alt rounded-s">
      <Typography>Predicción</Typography>
      {vote.map((v) => (
        <Typography key={v.actual}>{v.nickname || v.draw_name}</Typography>
      ))}
    </div>
  </div>
);

export const Vote = async ({ header, vote }: VoteProps) => {
  return (
    <div className="flex flex-col border-b-width-m border-low py-layout-02 last:border-none">
      <Typography variant="label" size="L">
        {header}
      </Typography>
      {vote.map((v, i) => (
        <Typography key={i} color="text-content-mid">
          {v.nickname || v.draw_name}
        </Typography>
      ))}
    </div>
  );
};
