import { BackHeader } from '@components/back-header';
import { Header } from '@components/header';
import { TournamentLocation } from '@components/tournament-card';
import { PATHS } from '@constants/paths';
import { getDecodedToken } from '@firebase/auth/server';
import { getTournamentState } from '@firebase/firestore/dto';
import { get } from '@firebase/firestore/server';
import { SectionSelector } from '@fragments/section-selector';
import { ComparedVotes } from '@fragments/votes';
import { redirect } from 'next/navigation';
import { TournamentLive } from './tournament.live';
import { TournamentSoon } from './tournament.soon';
import { VotesSections } from './votes.section';

const TournamentPage = async ({ params }: { params: Promise<{ year: number; id: string }> }) => {
  const { uid } = await getDecodedToken();
  const { year, id } = await params;

  const tournament = await get(`tournaments/${year}/tour`, id);
  if (!tournament) redirect(PATHS.TOURNAMENTS);

  const state = getTournamentState(tournament);
  if (state === 'next') redirect(PATHS.TOURNAMENTS);

  const title = tournament.name;
  const subtitle = <TournamentLocation {...tournament} />;

  return (
    <div className="flex flex-col h-full overflow-y-clip">
      {/* On desktop the list is right beside it */}
      <div className="lg:hidden">
        <BackHeader defaultRoute="/" />
      </div>
      <Header title={title} subtitle={subtitle} />
      {
        {
          old: (
            <SectionSelector
              sections={[
                { label: 'Mis resultados', content: <ComparedVotes tid={id} uid={uid} year={year} /> },
                { label: 'Votaciones', content: <VotesSections tid={id} uid={uid} year={year} /> },
              ]}
            />
          ),
          live: <TournamentLive tid={id} uid={uid} year={year} />,
          soon: <TournamentSoon tid={id} uid={uid} year={year} title={title} subtitle={subtitle} />,
        }[state]
      }
    </div>
  );
};

export default TournamentPage;
