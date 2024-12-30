'use client';

import { SectionTab } from '@components/section-tab';
import type { SectionSelectorProps } from '@fragments/section-selector/section-selector.types';
import { useMemo, useState } from 'react';

export const SectionSelector = ({ sections }: SectionSelectorProps) => {
  const [index, setIndex] = useState(0);
  const memoizedContent = useMemo(() => sections[index].content, [index, sections]);

  return (
    <div className="flex-grow overflow-y-clip flex flex-col">
      <div className="relative flex -mx-layout-04 border-b-width-m text-content-mid">
        {sections.map(({ label }, i) => (
          <SectionTab key={label} label={label} selected={index === i} onSelected={() => setIndex(i)} />
        ))}
        <div
          style={{
            width: `${((1 / sections.length) * 100).toFixed(2)}%`,
            bottom: 'calc(var(--tokens-border-width-m) - var(--tokens-layout-size-00))',
            translate: `${100 * index}%`,
          }}
          className="transition-all absolute h-layout-00 bg-highlight-high"
        />
      </div>
      <section className="-mx-layout-04 px-layout-04 py-layout-06 overflow-y-auto scrollbar-none">{memoizedContent}</section>
    </div>
  );
};
