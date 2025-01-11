import { get, select } from '@firebase/firestore/server';
import { authConfig } from '@firebase/server.config';
import { SectionSelector } from '@fragments/section-selector';
import { Slides } from '@fragments/slides';
import { entries, keys } from '@shared/object';
import { getStringOrUnknown } from '@shared/string';
import { getTokens } from 'next-firebase-auth-edge';
import { cookies, headers } from 'next/headers';
import { AchievementsSection } from './achievements.section';
import { ClassificationSection } from './classification.section';
import { GroupsEmptyState } from './group.empty-state';
import { GroupHeader } from './group.header';

const GroupsPage = async () => {
  const tokens = await getTokens(await cookies(), { ...authConfig, headers: await headers() });
  if (!tokens) {
    return <GroupsEmptyState />;
  }

  const {
    decodedToken: { uid },
  } = tokens;

  const user = await get('users', uid);
  if (!user?.groups) {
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
            { label: 'Logros', content: <AchievementsSection /> },
          ]}
        />
      </div>
    )),
    <GroupsEmptyState key="empty-state" />,
  ];

  return <Slides slides={slides} />;
};

export default GroupsPage;
