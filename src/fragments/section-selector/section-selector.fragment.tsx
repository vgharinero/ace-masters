'use client';

import { SectionTab } from '@components/section-tab';
import type { SectionSelectorProps } from '@fragments/section-selector/section-selector.types';
import { useMemo, useState } from 'react';

export const SectionSelector = ({ sections }: SectionSelectorProps) => {
  const [index, setIndex] = useState(0);
  const memoizedContent = useMemo(() => sections[index].content, [index, sections]);

  return (
    <div>
      <>
        <div className="flex absolute left-0 right-0 border-b-width-m text-content-mid">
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
        {/* Trick to make absolute div have height */}
        <div className="invisible">
          <SectionTab label="·" />
        </div>
        {/* --- */}
      </>
      <section className="pt-layout-06">{memoizedContent}</section>
    </div>
  );
};
