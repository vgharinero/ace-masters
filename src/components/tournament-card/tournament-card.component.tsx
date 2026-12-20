import { Link } from '@components/link';
import { LocalizedCountDown, LocalizedDateRange } from '@components/localized-date';
import { Typography } from '@components/typography';
import { mapTournamentSurface, mapTournamentType, type Tournament } from '@firebase/firestore/dto';
import { clsx } from 'clsx';
import type { TournamentCardProps } from './tournament-card.types';

export const TournamentLocation = ({ country, flag, cities }: Pick<Tournament, 'country' | 'flag' | 'cities'>) => (
  <div className="flex gap-layout-02 items-center">
    <svg className="w-layout-05 h-layout-03 rounded-s shadow-md overflow-hidden">
      <use href={`/flags.svg#flag-${flag}`} />
    </svg>
    <Typography variant="body" size="M" color="text-content-mid">
      {cities.join('-')}, {country}
    </Typography>
  </div>
);

export const TournamentCard = ({ tournament, state }: TournamentCardProps) => {
  const card = (
    <div
      className={clsx(
        'w-full rounded-m overflow-hidden bg-background-base border-width-m border-low',
        // The open tournament, when the list sits beside it on desktop
        'lg:group-data-[active=true]:[outline:2px_solid_rgb(var(--tokens-color-highlight-high))] lg:group-data-[active=true]:[outline-offset:-1px]',
      )}
    >
      {state !== 'old' && (
        <div
          className={clsx(
            'w-full',
            'flex',
            'justify-center',
            'items-center',
            'py-layout-01',
            state === 'live' ? 'bg-success-high' : state === 'soon' ? 'bg-warning-high' : 'bg-background-mid',
          )}
        >
          <div className="uppercase">
            <Typography variant="label" size="M" color="text-content-on">
              {
                {
                  live: 'live',
                  soon: <LocalizedCountDown timestamp={tournament.start} />,
                  next: <LocalizedDateRange start={tournament.start} end={tournament.end} />,
                }[state]
              }
            </Typography>
          </div>
        </div>
      )}
      <div className="flex p-layout-04 justify-between">
        <div className="flex flex-col gap-layout-01">
          <div className="max-w-[230px]">
            <Typography variant="label" size="L">
              {tournament.name}
            </Typography>
          </div>
          <TournamentLocation {...tournament} />
        </div>
        <div className="flex flex-col items-end gap-layout-01">
          <Typography variant="label" size="L" color="text-content-mid">
            {mapTournamentType(tournament.type)}
          </Typography>
          <Typography variant="body" size="M" color="text-content-mid">
            {mapTournamentSurface(tournament.surface)}
          </Typography>
        </div>
      </div>
    </div>
  );

  return state !== 'next' ? (
    <Link href={`/tournaments/${tournament.season}/${tournament.id}`} className="group">
      {card}
    </Link>
  ) : (
    card
  );
};
