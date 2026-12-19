import { AchievementCard } from '@components/achievement-card';
import { ACHIEVEMENTS, formatTimes, getHolders } from '@constants/achievements';
import { select } from '@firebase/firestore/server';
import { entries } from '@shared/object';

/** Who holds each achievement inside the group. `members` maps uid to nickname. */
export const AchievementsSection = async ({ members }: { members: Record<string, string> }) => {
  const stats = Object.fromEntries(await Promise.all(entries(members).map(async ([uid]) => [uid, (await select('users', uid, ['stats']))?.stats] as const)));

  return (
    <div className="flex flex-col gap-layout-02 mb-layout-06">
      {ACHIEVEMENTS.map((achievement) => {
        const { value, uids } = getHolders(achievement, stats);
        return (
          <AchievementCard
            key={achievement.id}
            title={achievement.title}
            description={achievement.description}
            value={uids.length > 0 ? formatTimes(value) : '–'}
            detail={uids.length > 0 ? uids.map((uid) => members[uid]).join(', ') : 'Nadie aún'}
          />
        );
      })}
    </div>
  );
};
