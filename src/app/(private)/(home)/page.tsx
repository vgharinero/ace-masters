import { getTournamentsCalendar } from '@atp-tour/tournaments';
import { Typography } from '@components/typography';
import { TournamentGroup } from '@fragments/tournament-group';

export default async function Home() {
  const tournaments = await getTournamentsCalendar();

  return (
    <div className="flex flex-col h-full">
      <div className="">
        <Typography variant="title" size="S" className="mb-[16px]">
          Tournaments
        </Typography>
        <div className="absolute left-0 right-0 h-[1px] bg-[#00000020]" />
      </div>
      <div className="flex-grow overflow-y-auto py-[24px]">
        <div className="flex flex-col gap-[30px]">
          <TournamentGroup chipProps={{ label: 'Antiguos', background: 'bg-background-low', color: 'text-content-mid' }} tournaments={tournaments.old} />
          <TournamentGroup chipProps={{ label: 'Ready para votar', background: 'bg-danger-high', color: 'text-content-on' }} tournaments={tournaments.voting} />
          <TournamentGroup chipProps={{ label: 'Live', background: 'bg-success-high', color: 'text-content-on' }} tournaments={tournaments.live} />
          <TournamentGroup chipProps={{ label: 'Next up', background: 'bg-background-mid', color: 'text-content-mid' }} tournaments={tournaments.next} />
        </div>
      </div>
    </div>
  );
}
