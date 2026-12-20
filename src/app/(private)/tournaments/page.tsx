import { ListDetail } from '../desktop.columns';
import { OpenOnDesktop } from './home.client';
import { getFeaturedTournament, getSeasonTournaments, TournamentList } from './list.section';

export const dynamic = 'force-dynamic';

const Home = async ({ searchParams }: { searchParams: Promise<{ year?: string }> }) => {
  const season = await getSeasonTournaments((await searchParams).year);
  const featured = getFeaturedTournament(season.groups);

  return (
    <>
      <ListDetail list={<TournamentList {...season} />} />
      {/* Desktop has room for a tournament next to the list, so it never shows an empty one */}
      {featured && <OpenOnDesktop href={`/tournaments/${featured.season}/${featured.id}`} />}
    </>
  );
};

export default Home;
