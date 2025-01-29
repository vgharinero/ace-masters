import { Typography } from '@components/typography';
import { select } from '@firebase/firestore/server';
import { GroupVotes } from '@fragments/group-votes';
import { SectionSelector } from '@fragments/section-selector';

export const VotesSections = async ({ tid, uid, year }: { tid: string; uid: string; year: number }) => {
  const user = await select('users', uid, ['groups']);
  if (!user?.groups) {
    return (
      <Typography>Para ver votaciones de otros jugadores, debes pertenecer antes a un grupo. Puedes crear uno o unirte a él en la pestaña de Grupos</Typography>
    );
  }

  const groups = (await Promise.all(user.groups.map(async (groupId) => await select('groups', groupId, ['id', 'name', 'members'])))).filter(
    (group) => group !== undefined,
  );

  return (
    <SectionSelector
      header="tags"
      sections={groups.map((group) => {
        const users = group.members;
        delete users[uid];

        return {
          key: group.name,
          label: group.name,
          content: <GroupVotes users={users} tid={tid} year={year} />,
        };
      })}
    />
  );
};
