'use client';

import { SectionSelector } from '@fragments/section-selector';

export const VotesSections = () => {
  return (
    <SectionSelector
      header="tags"
      sections={[
        { label: '2025', content: <>2025</> },
        { label: '2024', content: <>2024</> },
      ]}
    />
  );
};
