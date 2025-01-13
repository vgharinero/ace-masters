import { Typography } from '@components/typography';
import { entries, keys } from '@shared/object';
import { Link } from '@components/link';
import { InviteMorePeopleCard } from './group.invite-card';
import { PATHS } from '@constants/paths';

export const ClassificationSection = async ({ groupId, members }: { groupId: string; members: Record<string, [string, number]> }) => (
  <div className="flex justify-center">
    <div className="w-full flex-col">
      {entries(members)
        .sort(([, [, pointsA]], [, [, pointsB]]) => pointsB - pointsA)
        .map(([uid, [nickname, points]]) => (
          <Link key={nickname} href={`${PATHS.PROFILE}/${uid}`}>
            <div className="flex justify-between px-layout-04 py-layout-03 border-b-width-m border-content-low">
              <Typography variant="label" size="M">
                {nickname}
              </Typography>
              <Typography variant="body" size="M" color="text-content-mid">
                {points} pts
              </Typography>
            </div>
          </Link>
        ))}
    </div>
    {keys(members).length < 2 && (
      <div className="absolute bottom-layout-10">
        <InviteMorePeopleCard groupId={groupId} />
      </div>
    )}
  </div>
);
