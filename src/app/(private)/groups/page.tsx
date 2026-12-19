import { getDecodedToken } from '@firebase/auth/server';
import { get, select } from '@firebase/firestore/server';
import { SectionSelector } from '@fragments/section-selector';
import { Slides } from '@fragments/slides';
import { entries, keys } from '@shared/object';
import { getStringOrUnknown } from '@shared/string';
import { AchievementsSection } from './achievements.section';
import { ClassificationSection } from './classification.section';
import { GroupsEmptyState } from './group.empty-state';
import { GroupHeader } from './group.header';

const GroupsPage = async () => {
  const { uid } = await getDecodedToken();
  const user = await select('users', uid, ['nickname', 'groups']);
  if (!user?.groups || user.groups.length < 1) {
    return <GroupsEmptyState />;
  }

  // TODO: Move mapping logic to dto

  const groups = (await Promise.all(user?.groups.map((groupId) => get('groups', groupId)))).filter((group) => group !== undefined);
  const users = await groups.reduce(
    async (accPromise, group) => {
      const acc = await accPromise;
      for (const userId of keys(group.members)) {
        if (userId === uid) {
          acc[userId] = user.nickname;
        } else if (!(userId in acc)) {
          const user = await select('users', userId, ['nickname']);
          acc[userId] = getStringOrUnknown(user?.nickname);
        }
      }
      return acc;
    },
    {} as Promise<Record<string, string>>,
  );

  const slides = [
    ...groups.map((group) => (
      <div key={group.id} className="flex flex-col w-full h-full overflow-y-clip">
        <GroupHeader groupId={group.id} name={group.name} members={keys(group.members).length} isAdmin={group.owner === uid} />
        <SectionSelector
          sections={[
            {
              label: 'Clasificación',
              content: (
                <ClassificationSection
                  groupId={group.id}
                  viewer={uid}
                  leaderMessage={group.leaderMessage}
                  members={entries(group.members).reduce(
                    (acc, [userId, points]) => {
                      acc[userId] = [users[userId], points];
                      return acc;
                    },
                    {} as Record<string, [string, number]>,
                  )}
                />
              ),
            },
            { label: 'Logros', content: <AchievementsSection members={Object.fromEntries(keys(group.members).map((member) => [member, users[member]]))} /> },
          ]}
        />
      </div>
    )),
    <GroupsEmptyState key="empty-state" />,
  ];

  return <Slides slides={slides} clearfix />;
};

export default GroupsPage;
