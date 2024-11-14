import { Typography } from '@components/typography';
import 'moment-timezone';
import type { TournamentCardProps } from './tournament-card.types';

export const TournamentCard = ({ tournament }: TournamentCardProps) => {
  return (
    <div key={tournament.name} className="bg-background-low flex justify-between p-[16px] rounded-[12px]">
      <div>
        <Typography variant="body" size="M">
          {tournament.name}
        </Typography>
        <Typography variant="body" size="M">
          {tournament.surface}
        </Typography>
      </div>
      <div className="flex flex-col items-end">
        <Typography variant="body" size="M" color="text-content-mid">
          {tournament.start.clone().tz('Europe/Madrid').format('DD-MM-YY HH:mm')}
          {' : '}
          {tournament.end.clone().tz('Europe/Madrid').format('DD-MM-YY HH:mm')}
        </Typography>
        <Typography variant="body" size="M" color="text-content-mid">
          {tournament.type}
        </Typography>
      </div>
    </div>
  );
};
