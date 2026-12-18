import { AchievementCard } from '@components/achievement-card';
import { Typography } from '@components/typography';
import { ACHIEVEMENTS, formatTimes, getHolders, getValue } from '@constants/achievements';
import { select } from '@firebase/firestore/server';

/** An achievement is the user's when they hold it in at least one of their groups. */
export const AchievementsSection = async ({ uid }: { uid: string }) => {
  const user = await select('users', uid, ['groups', 'stats']);
  const groups = await Promise.all((user?.groups ?? []).map((groupId) => select('groups', groupId, ['members'])));
  const memberIds = [...new Set(groups.flatMap((group) => Object.keys(group?.members ?? {})))];
  const stats = Object.fromEntries(await Promise.all(memberIds.map(async (member) => [member, (await select('users', member, ['stats']))?.stats] as const)));

  const earned = ACHIEVEMENTS.filter((achievement) =>
    groups.some((group) => {
      const groupStats = Object.fromEntries(Object.keys(group?.members ?? {}).map((member) => [member, stats[member]]));
      return getHolders(achievement, groupStats).uids.includes(uid);
    }),
  );
  const pending = ACHIEVEMENTS.filter((achievement) => !earned.includes(achievement));

  const renderList = (title: string, achievements: typeof ACHIEVEMENTS) =>
    achievements.length > 0 && (
      <section className="flex flex-col gap-layout-03">
        <Typography variant="label" size="L">
          {title}
        </Typography>
        <div className="flex flex-col gap-layout-02">
          {achievements.map((achievement) => (
            <AchievementCard
              key={achievement.id}
              title={achievement.title}
              description={achievement.description}
              value={formatTimes(getValue(achievement, user?.stats))}
            />
          ))}
        </div>
      </section>
    );

  return (
    <div className="flex flex-col gap-layout-06 mb-layout-06">
      {renderList('Mis logros', earned)}
      {renderList('Por conseguir', pending)}
    </div>
  );
};
