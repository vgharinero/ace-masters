import { Header } from '@components/header';
import { getTournamentState } from '@firebase/firestore/dto';
import { getAll } from '@firebase/firestore/server';
import { TournamentGroup } from '@fragments/tournament-group';
import { ScrollHandler } from './home.client';

export const dynamic = 'force-dynamic';

const Home = async () => {
  // TODO: improve using select all (players may be too big, increase payload size)
  const tournaments = await getAll('tournaments/2025/tour');
  const { old, live, soon, next } = Object.groupBy(tournaments, (t) => getTournamentState(t));

  return (
    <div className="flex flex-col h-full overflow-y-clip">
      <Header title="Torneos" />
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
