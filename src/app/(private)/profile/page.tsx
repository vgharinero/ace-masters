import { BackHeader } from '@components/back-header';
import { Typography } from '@components/typography';
import { PATHS } from '@constants/paths';
import { get } from '@firebase/firestore/server';
import { authConfig } from '@firebase/server.config';
import { SectionSelector } from '@fragments/section-selector';
import { getTokens } from 'next-firebase-auth-edge';
import { cookies, headers } from 'next/headers';
import { AchievementsSection } from './achievements.section';
import { ProfileMenu } from './profile.menu';
import { VotesSections } from './votes.section';
import { WallSection } from './wall.section';

const ProfilePage = async ({ uid }: { uid: string }) => {
  // TODO: review if it is secure
  const tokens = await getTokens(await cookies(), { ...authConfig, headers: await headers() });
  if (!tokens) {
    return null;
  }

  const {
    decodedToken: { uid: decodedUid },
  } = tokens;
  const otherUserProfile = uid !== undefined && uid != decodedUid;
  uid ??= decodedUid;

  const user = await get('users', uid);
  if (!user) {
    return null;
  }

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
      <SectionSelector
        sections={[
          { label: 'Muro', content: <WallSection owner={uid} viewer={decodedUid} messagesByDate={user.messages} /> },
          { label: 'Logros', content: <AchievementsSection /> },
          { label: 'Votaciones', content: <VotesSections /> },
        ]}
      />
    </div>
  );
};

export default ProfilePage;
