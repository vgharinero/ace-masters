import { SectionSelector } from '@fragments/section-selector';
import { UserChip } from '@fragments/user-chip';
import { AchievementsSection } from './achievements.section';
import { VotesSections } from './votes.section';
import { WallSection } from './wall.section';

const ProfilePage = () => {
  return (
    <div className="flex flex-col gap-layout-05 h-full">
      <UserChip />
      <SectionSelector
        sections={[
          { label: 'Muro', content: <WallSection /> },
          { label: 'Logros', content: <AchievementsSection /> },
          { label: 'Votaciones', content: <VotesSections /> },
        ]}
      />
    </div>
  );
};

export default ProfilePage;
