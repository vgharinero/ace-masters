import { get } from '@firebase/firestore/server';
import { authConfig } from '@firebase/server.config';
import { SectionSelector } from '@fragments/section-selector';
import { Slides } from '@fragments/slides';
import { keys } from '@shared/object';
import { getTokens } from 'next-firebase-auth-edge';
import { cookies, headers } from 'next/headers';
import { ClassificationSection } from './classification.section';
import { GroupsEmptyState } from './empty.state';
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

  const groups = (await Promise.all(user?.groups.map((groupId) => get('groups', groupId)))).filter((group) => group !== undefined);
  const slides = [
    ...groups.map((group) => (
      <div key={group.id} className="flex flex-col w-full h-full overflow-y-clip">
        <GroupHeader name={group.name} members={keys(group.members).length} />
        <SectionSelector
          sections={[
            { label: 'Clasificación', content: <ClassificationSection groupId={group.id} members={group.members} /> },
            { label: 'Logros', content: 'Esta sección aún no esta disponible' },
          ]}
        />
      </div>
    )),
    <GroupsEmptyState />,
  ];

  return <Slides slides={slides} />;
};

export default GroupsPage;
