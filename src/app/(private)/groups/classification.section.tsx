import { Typography } from '@components/typography';
import { get } from '@firebase/firestore/server';
import { keys } from '@shared/object';
import { InviteMorePeopleCard } from './invite.card';

export const ClassificationSection = async ({ groupId, members }: { groupId: string; members: Record<string, number> }) => {
  const users = (await Promise.all(keys(members).map((id) => get('users', id)))).filter((user) => user !== undefined);

  return (
    <div className="flex justify-center">
      <div className="w-full flex-col">
        {users.map((user) => (
          <div key={user.id} className="flex justify-between px-layout-04 py-layout-03 border-b-width-m border-content-low">
            <Typography variant="label" size="M">
              {user?.nickname}
            </Typography>
            <Typography variant="body" size="M" color="text-content-mid">
              {members[user.id]} pts
            </Typography>
          </div>
        ))}
      </div>
      {users.length < 2 && <InviteMorePeopleCard groupId={groupId} />}
    </div>
  );
};
