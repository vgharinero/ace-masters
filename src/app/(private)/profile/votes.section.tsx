import { Typography } from '@components/typography';
import { getAll, getSeasons, selectAll } from '@firebase/firestore/server';
import { SectionSelector } from '@fragments/section-selector';
import { Votes } from '@fragments/votes';

/** Finished tournaments of one season that the user predicted, most recent first. */
const getSeasonVotes = async (uid: string, season: number) => {
  const [votes, tournaments] = await Promise.all([getAll(`users/${uid}/votes/${season}/tour`), selectAll(`tournaments/${season}/tour`, ['id', 'name', 'end'])]);
  const now = Math.floor(Date.now() / 1000);
  const tournamentsById = new Map(tournaments?.map((tournament) => [tournament.id, tournament]));

  return votes
    .map((vote) => ({ vote, tournament: tournamentsById.get(vote.id) }))
    .filter(
      // The scoring script also writes the official results for users who did not vote: skip those
      (entry): entry is typeof entry & { tournament: NonNullable<typeof entry.tournament> } =>
        entry.tournament !== undefined && entry.tournament.end < now && entry.vote.winner?.draw_name !== undefined,
    )
    .sort((a, b) => b.tournament.end - a.tournament.end);
};

export const VotesSections = async ({ uid, own }: { uid: string; own: boolean }) => {
  const seasons = await getSeasons();
  const sections = (
    await Promise.all(
      seasons.map(async (season) => {
        const entries = await getSeasonVotes(uid, season);
        if (entries.length === 0) return undefined;

        return {
          label: String(season),
          content: (
            <div className="flex flex-col gap-layout-02 mb-layout-06">
              {entries.map(({ vote, tournament }) => (
                <Votes key={tournament.id} uid={uid} votes={vote} title={tournament.name} />
              ))}
            </div>
          ),
        };
      }),
    )
  ).filter((section) => section !== undefined);

  if (sections.length === 0) {
    return <Typography>{own ? 'Aún no has votado' : 'Aún no ha votado'} ningún torneo que haya terminado</Typography>;
  }

  return <SectionSelector header="tags" sections={sections} />;
};
