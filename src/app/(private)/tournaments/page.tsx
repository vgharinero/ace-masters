import { Header } from '@components/header';
import { getTournamentState } from '@firebase/firestore/dto';
import { getAll, getSeasons } from '@firebase/firestore/server';
import { TournamentGroup } from '@fragments/tournament-group';
import { ScrollHandler, SeasonSelector } from './home.client';

export const dynamic = 'force-dynamic';

/** The requested season if it exists, otherwise the current one, otherwise the latest. */
const pickSeason = (seasons: number[], requested?: string) => {
  const year = Number(requested);
  if (seasons.includes(year)) return year;

  const current = new Date().getFullYear();
  return seasons.includes(current) ? current : (seasons[0] ?? current);
};

const Home = async ({ searchParams }: { searchParams: Promise<{ year?: string }> }) => {
  const seasons = await getSeasons();
  const season = pickSeason(seasons, (await searchParams).year);

  // TODO: improve using select all (players may be too big, increase payload size)
  const tournaments = await getAll(`tournaments/${season}/tour`);
  const { old, live, soon, next } = Object.groupBy(tournaments, (t) => getTournamentState(t));

  return (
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
};

export default Home;
