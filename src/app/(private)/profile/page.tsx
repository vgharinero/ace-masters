import { SectionSelector } from '@fragments/section-selector';
import { UserChip } from '@fragments/user-chip';
import { AchievementsSection } from './achievements.section';
import { MyVotesSections } from './my-votes.section';
import { WallSection } from './wall.section';

const ProfilePage = () => {
  return (
    <div className="flex flex-col h-full overflow-y-clip">
      <UserChip />
      <SectionSelector
        sections={[
          { label: 'Muro', content: <WallSection /> },
          { label: 'Logros', content: <AchievementsSection /> },
          { label: 'Votaciones', content: <MyVotesSections /> },
        ]}
      />
    </div>
  );
};

export default ProfilePage;
