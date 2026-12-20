import { Header } from '@components/header';
import { getTournamentState, type Tournament } from '@firebase/firestore/dto';
import { getAll, getSeasons } from '@firebase/firestore/server';
import { TournamentGroup } from '@fragments/tournament-group';
import { ScrollHandler, SeasonSelector } from './home.client';

/** The requested season if it exists, otherwise the current one, otherwise the latest. */
const pickSeason = (seasons: number[], requested?: string) => {
  const year = Number(requested);
  if (seasons.includes(year)) return year;

  const current = new Date().getFullYear();
  return seasons.includes(current) ? current : (seasons[0] ?? current);
};

/** A season's tournaments grouped by state: finished, live, open for voting and upcoming. */
export const getSeasonTournaments = async (requested?: string) => {
  const seasons = await getSeasons();
  const season = pickSeason(seasons, requested);

  // TODO: improve using select all (players may be too big, increase payload size)
  const tournaments = await getAll(`tournaments/${season}/tour`);
  const groups = Object.groupBy(tournaments, (t) => getTournamentState(t));
  return { season, seasons, groups };
};

type SeasonTournaments = Awaited<ReturnType<typeof getSeasonTournaments>>;

/** What desktop opens next to the list: the live tournament, else the next to vote on, else the last one played. */
export const getFeaturedTournament = ({ live, soon, old }: SeasonTournaments['groups']): Tournament | undefined =>
  live?.[0] ?? soon?.toSorted((a, b) => a.start - b.start)[0] ?? old?.toSorted((a, b) => b.end - a.end)[0];

export const TournamentList = ({ season, seasons, groups: { old, live, soon, next } }: SeasonTournaments) => (
  <div className="flex flex-col h-full overflow-y-clip">
    <Header title="Torneos" action={<SeasonSelector season={season} seasons={seasons} />} />
    <div className="scrollbar-none overflow-y-auto">
      {old && <TournamentGroup tournaments={old} state="old" />}
      {live && <TournamentGroup label="LIVE" tournaments={live} state="live" />}
      {soon && <TournamentGroup label="Ready para votar" tournaments={soon} state="soon" />}
      {next && <TournamentGroup label="Next up" tournaments={next} state="next" />}
      <ScrollHandler targetIds={['LIVE', 'Ready para votar', 'Next up']} />
    </div>
  </div>
);
