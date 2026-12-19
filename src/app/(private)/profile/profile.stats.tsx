import { Typography } from '@components/typography';
import { sortMembers } from '@firebase/firestore/dto';
import { select } from '@firebase/firestore/server';

/** Best position of `uid` among the groups shared with `viewer`, or undefined if they share none. */
const getSharedRanking = async (uid: string, viewer: string) => {
  const [user, me] = await Promise.all([select('users', uid, ['groups']), select('users', viewer, ['groups'])]);
  const shared = (user?.groups ?? []).filter((groupId) => me?.groups?.includes(groupId));
  const positions = await Promise.all(
    shared.map(async (groupId) => {
      const group = await select('groups', groupId, ['members']);
      const ranking = sortMembers(Object.entries(group?.members ?? {}));
      return ranking.findIndex(([member]) => member === uid) + 1;
    }),
  );
  const best = positions.filter((position) => position > 0);
  return best.length > 0 ? Math.min(...best) : undefined;
};

const Stat = ({ label, value }: { label: string; value: string | number }) => (
  <div className="flex-1 flex flex-col gap-layout-01">
    <Typography variant="body" size="S" color="text-content-mid">
      {label}
    </Typography>
    <Typography variant="label" size="L">
      {value}
    </Typography>
  </div>
);

export const ProfileStats = async ({ uid, viewer }: { uid: string; viewer: string }) => {
  const [user, ranking] = await Promise.all([select('users', uid, ['stats']), getSharedRanking(uid, viewer)]);
  const picks = user?.stats?.picks ?? {};

  return (
    <div className="flex gap-layout-04 p-layout-04 mb-layout-05 bg-background-base rounded-m border-width-m border-low">
      <Stat label="Ranking" value={ranking ? `${ranking}º` : '–'} />
      <Stat label="Españoles" value={picks.esp ?? 0} />
      <Stat label="Italianos" value={picks.ita ?? 0} />
    </div>
  );
};
