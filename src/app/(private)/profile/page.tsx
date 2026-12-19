import { BackHeader } from '@components/back-header';
import { Typography } from '@components/typography';
import { PATHS } from '@constants/paths';
import { getDecodedToken } from '@firebase/auth/server';
import { select } from '@firebase/firestore/server';
import { SectionSelector } from '@fragments/section-selector';
import { AchievementsSection } from './achievements.section';
import { ProfileMenu } from './profile.menu';
import { ProfileStats } from './profile.stats';
import { VotesSections } from './votes.section';
import { WallSection } from './wall.section';

const ProfilePage = async ({ uid }: { uid: string }) => {
  // TODO: review if it is secure
  const { uid: decodedUid } = await getDecodedToken();
  const otherUserProfile = uid !== undefined && uid != decodedUid;
  uid ??= decodedUid;

  const user = await select('users', uid, ['avatar', 'fullname', 'nickname']);
  if (!user) return null;

  return (
    <div className="flex flex-col h-full overflow-y-clip">
      {otherUserProfile && <BackHeader defaultRoute={PATHS.GROUPS} />}
      <div className="flex items-center justify-between mb-layout-05">
        <div className="flex gap-layout-04">
          <img src={user.avatar} width="52" height="52" className="rounded-full" alt="user profile picture" />
          <div className="flex flex-col justify-center">
            <Typography variant="label" size="L">
              {user.fullname}
            </Typography>
            <Typography variant="label" size="M" color="text-content-low">
              {user.nickname}
            </Typography>
          </div>
        </div>
        {!otherUserProfile && <ProfileMenu />}
      </div>
      {otherUserProfile && <ProfileStats uid={uid} viewer={decodedUid} />}
      <SectionSelector
        sections={[
          { label: 'Muro', content: <WallSection owner={uid} nickname={user.nickname} viewer={decodedUid} /> },
          { label: 'Logros', content: <AchievementsSection uid={uid} /> },
          { label: 'Votaciones', content: <VotesSections uid={uid} own={!otherUserProfile} /> },
        ]}
      />
    </div>
  );
};

export default ProfilePage;
