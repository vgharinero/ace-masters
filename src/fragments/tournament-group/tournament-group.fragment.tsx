import { Chip } from '@components/chip';
import { TournamentCard } from '@components/tournament-card';
import type { TournamentGroupProps } from './tournament-group.types';

export const TournamentGroup = ({ chipProps, tournaments }: TournamentGroupProps) => (
  <div className="flex flex-col gap-[12px]">
    <Chip {...chipProps} />
    {tournaments.map((tournament) => (
      <TournamentCard key={JSON.stringify(tournament)} tournament={tournament} />
    ))}
  </div>
);
