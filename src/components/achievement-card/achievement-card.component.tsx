import { Typography } from '@components/typography';
import type { AchievementCardProps } from './achievement-card.types';

export const AchievementCard = ({ title, description, value, detail }: AchievementCardProps) => (
  <div className="flex items-center gap-layout-02 p-layout-04 bg-background-base rounded-m border-width-m border-low">
    <div className="shrink-0 w-layout-08 h-layout-08 mr-layout-02 rounded-full bg-background-low" />
    <div className="flex-grow min-w-0 flex flex-col">
      <Typography variant="body" size="M">
        {title}
      </Typography>
      <Typography variant="body" size="S" color="text-content-mid">
        {description}
      </Typography>
    </div>
    <div className="shrink-0 flex flex-col items-end text-right">
      <Typography variant="body" size="M">
        {value}
      </Typography>
      {detail && (
        <Typography variant="body" size="S" color="text-content-mid">
          {detail}
        </Typography>
      )}
    </div>
  </div>
);
