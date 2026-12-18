import { Link } from '@components/link';
import { Typography } from '@components/typography';
import { PATHS } from '@constants/paths';
import { sortMembers, type Group } from '@firebase/firestore/dto';
import { entries } from '@shared/object';
import { LeaderMessageForm } from './classification.leader';
import { InviteMorePeopleCard } from './group.invite-card';

export const ClassificationSection = async ({
  groupId,
  members,
  viewer,
  leaderMessage,
}: {
  groupId: string;
  members: Record<string, [string, number]>;
  viewer: string;
  leaderMessage: Group['leaderMessage'];
}) => {
  const ranking = sortMembers(entries(members).map(([uid, [, points]]) => [uid, points] as [string, number]));
  const leader = ranking[0]?.[0];
  // A message stays only while its author leads
  const message = leaderMessage?.uid === leader ? leaderMessage.content : undefined;

  return (
    <div className="flex justify-center">
      <div className="w-full flex-col">
        {ranking.map(([uid, points]) => (
          <Link key={uid} href={`${PATHS.PROFILE}/${uid}`} className="touch-pan-y">
            <div className="flex flex-col gap-layout-02 px-layout-04 py-layout-03 border-b-width-m border-content-low">
              <div className="flex justify-between">
                <Typography variant="label" size="M">
                  {members[uid][0]}
                </Typography>
                <Typography variant="body" size="M" color="text-content-mid">
                  {points} pts
                </Typography>
              </div>
              {uid === leader &&
                (uid === viewer ? (
                  <LeaderMessageForm groupId={groupId} message={message} />
                ) : (
                  message && (
                    <div className="w-full bg-background-base rounded-m px-layout-03 py-layout-04 border-width-m border-low">
                      <Typography variant="body" size="M">
                        {message}
                      </Typography>
                    </div>
                  )
                ))}
            </div>
          </Link>
        ))}
      </div>
      {ranking.length < 2 && (
        <div className="absolute bottom-layout-10">
          <InviteMorePeopleCard groupId={groupId} />
        </div>
      )}
    </div>
  );
};
