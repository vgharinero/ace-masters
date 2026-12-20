import type { PropsWithChildren } from 'react';
import { ListDetail } from '../../desktop.columns';
import { getSeasonTournaments, TournamentList } from '../list.section';

// The season's list stays beside the open tournament on desktop, and is kept while moving between them
const SeasonLayout = async ({ params, children }: PropsWithChildren<{ params: Promise<{ year: string }> }>) => {
  const season = await getSeasonTournaments((await params).year);
  return <ListDetail list={<TournamentList {...season} />}>{children}</ListDetail>;
};

export default SeasonLayout;
