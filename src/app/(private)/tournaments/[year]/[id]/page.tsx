import { BackHeader } from '@components/back-header';
import { Button } from '@components/button';
import { Header } from '@components/header';
import { TournamentLocation } from '@components/tournament-card';
import { PATHS } from '@constants/paths';
import { getTournamentState } from '@firebase/firestore/dto';
import { get } from '@firebase/firestore/server';
import { SectionSelector } from '@fragments/section-selector';
import { redirect } from 'next/navigation';
import { ResultsSection } from './results.section';
import { VotesSections } from './votes.section';

const TournamentPage = async ({ params }: { params: Promise<{ year: string; id: string }> }) => {
  const { year, id } = await params;

  const tournament = await get(`tournaments/${Number(year)}/tour`, id);
  if (!tournament) redirect(PATHS.TOURNAMENTS);

  const state = getTournamentState(tournament);
  if (state === 'next') redirect(PATHS.TOURNAMENTS);

  return (
    <div className="">
      <BackHeader defaultRoute="/" />
      <Header>
        {tournament.name}
        <TournamentLocation {...tournament} />
      </Header>
      {
        {
          old: (
            <SectionSelector
              sections={[
                { label: 'Mis resultados', content: <ResultsSection /> },
                { label: 'Votaciones', content: <VotesSections /> },
              ]}
            />
          ),
          live: <VotesSections />,
          soon: (
            <>
              <VotesSections />
              <Button label="Comenzar votación" />
            </>
          ),
        }[state]
      }
    </div>
  );
};

export default TournamentPage;
