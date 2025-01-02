import { LocalizedCountDown, LocalizedDateRange } from '@components/localized-date';
import { Typography } from '@components/typography';
import { getTournamentEndYear, mapTournamentSurface, mapTournamentType, type Tournament } from '@firebase/firestore/dto';
import { clsx } from 'clsx';
import Image from 'next/image';
import Link from 'next/link';
import type { TournamentCardProps } from './tournament-card.types';

export const TournamentLocation = ({ country, flag, cities }: Pick<Tournament, "country" | "flag" | "cities">) => (
  <div className="flex gap-layout-02 items-center">
    <Image src={flag} width="0" height="0" sizes="100vw" className="w-auto h-layout-03 rounded-sm shadow-md" alt={`${country} flag`} priority />
    <Typography variant="body" size="M" color="text-content-mid">
      {cities.join('-')}, {country}
    </Typography>
  </div>
);

export const TournamentCard = ({ tournament, state }: TournamentCardProps) => (
    <Link className="w-full rounded-m overflow-hidden bg-background-base" href={state !== 'next' ? `/tournaments/${getTournamentEndYear(tournament)}/${tournament.id}` : ''}>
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
          <TournamentLocation country={tournament.country} flag={tournament.flag} cities={tournament.cities} />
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
    </Link>
  );
