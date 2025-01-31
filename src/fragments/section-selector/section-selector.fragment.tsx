'use client';

import { SectionTab } from '@components/section-tab';
import { Tag } from '@components/tag';
import { Typography } from '@components/typography';
import { lazy, Suspense, useMemo, useState } from 'react';
import type { SectionSelectorHeaderProps, SectionSelectorProps } from './section-selector.types';
import { LoadingContent } from '@contexts/loading';

const TabsHeader = ({ index, setIndex, labels }: SectionSelectorHeaderProps) => (
  <div className="relative flex -mx-layout-04 border-b-width-m text-content-mid">
    {labels.map((label, i) => (
      <SectionTab key={label} label={label} selected={index === i} onSelected={() => setIndex(i)} />
    ))}
    <div
      style={{
        width: `${((1 / labels.length) * 100).toFixed(2)}%`,
        bottom: 'calc(var(--tokens-border-width-m) - var(--tokens-layout-size-00))',
        translate: `${100 * index}%`,
      }}
      className="transition-all absolute h-layout-00 bg-highlight-high"
    />
  </div>
);

// SectionTab receives active property, where Tag decides by its own if is selected or not
// TODO: join behaviours
const TagsHeader = ({ index, setIndex, labels }: SectionSelectorHeaderProps) => (
  <div>
    <div className="flex gap-layout-02 overflow-x-auto scrollbar-none">
      {labels.map((label, i) => (
        <Tag key={label} selected={index === i} onSelected={() => setIndex(i)}>
          <Typography variant="label" size="S">
            {label}
          </Typography>
        </Tag>
      ))}
    </div>
  </div>
);

export const SectionSelector = ({ header = 'tabs', sections }: SectionSelectorProps) => {
  const [index, setIndex] = useState(0);
  const labels = sections.map((section) => section.label);

  const LazyContent = useMemo(() => {
    return lazy(() => Promise.resolve({ default: () => sections[index].content }));
  }, [index, sections]);

  return (
    <div className="flex-grow min-h-0 overflow-y-clip flex flex-col gap-layout-06">
      {
        {
          tabs: <TabsHeader index={index} setIndex={setIndex} labels={labels} />,
          tags: <TagsHeader index={index} setIndex={setIndex} labels={labels} />,
        }[header]
      }
      <section className="flex-grow flex flex-col overflow-y-auto scrollbar-none touch-pan-y">
        <Suspense fallback={<LoadingContent />}>
          <LazyContent />
        </Suspense>
      </section>
    </div>
  );
};
