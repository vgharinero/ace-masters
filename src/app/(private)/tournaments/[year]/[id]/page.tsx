import { BackHeader } from '@components/back-header';
import { Button } from '@components/button';
import { Header } from '@components/header';
import { TournamentLocation } from '@components/tournament-card';
import { PATHS } from '@constants/paths';
import { getDecodedToken } from '@firebase/auth/server';
import { getTournamentState } from '@firebase/firestore/dto';
import { get } from '@firebase/firestore/server';
import { SectionSelector } from '@fragments/section-selector';
import { VotesWithResults } from '@fragments/votes';
import { redirect } from 'next/navigation';
import { TournamentLive } from './tournament.live';
import { VotesSections } from './votes.section';

const TournamentPage = async ({ params }: { params: Promise<{ year: number; id: string }> }) => {
  const { uid } = await getDecodedToken();
  const { year, id } = await params;

  const tournament = await get(`tournaments/${year}/tour`, id);
  if (!tournament) redirect(PATHS.TOURNAMENTS);

  const state = getTournamentState(tournament);
  if (state === 'next') redirect(PATHS.TOURNAMENTS);

  return (
    <div className="">
      <BackHeader defaultRoute="/" />
      <Header title={tournament.name} subtitle={<TournamentLocation {...tournament} />} />
      {
        {
          old: (
            <SectionSelector
              sections={[
                { label: 'Mis resultados', content: <VotesWithResults tid={id} uid={uid} year={year} /> },
                { label: 'Votaciones', content: <VotesSections tid={id} uid={uid} year={year} /> },
              ]}
            />
          ),
          live: <TournamentLive tid={id} uid={uid} year={year} />,
          soon: (
            <>
              <VotesSections tid={id} uid={uid} year={year} />
              <Button label="Comenzar votación" />
            </>
          ),
        }[state]
      }
    </div>
  );
};

export default TournamentPage;
