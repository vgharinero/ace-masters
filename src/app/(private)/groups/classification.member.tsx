import { Typography } from '@components/typography';

export const ClassificationMember = ({ nickname, points }: { nickname: string; points: string }) => {
  return (
    <div key={nickname} className="flex justify-between px-layout-04 py-layout-03 border-b-width-m border-content-low">
      <Typography variant="label" size="M">
        {nickname}
      </Typography>
      <Typography variant="body" size="M" color="text-content-mid">
        {points} pts
      </Typography>
    </div>
  );
};
