import { Header } from '@components/header';
import { getTournamentState } from '@firebase/firestore/dto';
import { getAll } from '@firebase/firestore/server';
import { TournamentGroup } from '@fragments/tournament-group';
import { ScrollHandler } from './home.client';

export default async function Home() {
  const tournaments = [...(await getAll('tournaments/2024/tour')), ...(await getAll('tournaments/2025/tour'))];
  const { old, live, soon, next } = Object.groupBy(tournaments, (t) => getTournamentState(t))

  return (
    <div className="flex flex-col h-full overflow-y-clip">
      <Header>Torneos</Header>
      <div className="scrollbar-none overflow-y-auto">
        {old && <TournamentGroup tournaments={old} state="old" />}
        {live && <TournamentGroup label="LIVE" tournaments={live} state="live" />}
        {soon && <TournamentGroup label="Ready para votar" tournaments={soon} state="soon" />}
        {next && <TournamentGroup label="Next up" tournaments={next} state="next" />}
        <ScrollHandler targetId="LIVE" />
      </div>
    </div>
  );
}
