import { Header } from '@components/header';
import { getAll } from '@firebase/firestore/server';
import type { Tournament } from '@firebase/firestore/types';
import { TournamentGroup } from '@fragments/tournament-group';
import { ScrollHandler } from './home.client';

export default async function Home() {
  const tournaments = [...(await getAll('tournaments/2024/tour')), ...(await getAll('tournaments/2025/tour'))];
  const [old, live, soon, next]: Tournament[][] = [[], [], [], []];

  tournaments.forEach((tournament) => {
    const date = new Date();
    date.setFullYear(2025, 3, 4); // fake
    const now = date.getTime();
    const startMs = tournament.start * 1000;
    const endMs = tournament.end * 1000;
    if (endMs < now) {
      old.push(tournament);
    } else if (startMs < now) {
      live.push(tournament);
    } else if (startMs - now < 7 * 24 * 3600 * 1000) {
      soon.push(tournament);
    } else {
      next.push(tournament);
    }
  });

  old.sort((a, b) => a.start - b.start);
  live.sort((a, b) => a.start - b.start);
  soon.sort((a, b) => a.start - b.start);
  next.sort((a, b) => a.start - b.start);

  return (
    <div className="flex flex-col w-full h-full overflow-y-clip">
      <Header>Torneos</Header>
      <div className="scrollbar-none overflow-y-auto">
        <TournamentGroup tournaments={old} state="old" />
        <TournamentGroup label="LIVE" tournaments={live} state="live" />
        <TournamentGroup label="Ready para votar" tournaments={soon} state="soon" />
        <TournamentGroup label="Next up" tournaments={next} state="next" />
        <ScrollHandler targetId="LIVE" />
      </div>
    </div>
  );
}
