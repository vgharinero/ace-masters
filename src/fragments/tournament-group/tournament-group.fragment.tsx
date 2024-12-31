import { TournamentCard } from '@components/tournament-card';
import { Typography } from '@components/typography';
import type { TournamentGroupProps } from './tournament-group.types';

export const TournamentGroup = ({ label, tournaments, state }: TournamentGroupProps) => (
  <div className="flex flex-col gap-layout-03 mb-layout-06" id={label}>
    {label && (
      <Typography variant="label" size="M">
        {label}
      </Typography>
    )}
    {tournaments.map((tournament) => (
      <TournamentCard key={tournament.id} tournament={tournament} state={state} />
    ))}
  </div>
);
