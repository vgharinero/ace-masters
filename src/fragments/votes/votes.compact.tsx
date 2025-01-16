'use client';

import { useRef, useState, type PropsWithChildren } from 'react';

export const CompactVotes = ({ children }: PropsWithChildren) => {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      className="relative transition-[max-height] w-full rounded-m border-width-m border-low overflow-hidden"
      style={{ maxHeight: expanded ? `${ref.current?.scrollHeight}px` : '152px' }}
      onClick={() => setExpanded((expanded) => !expanded)}
    >
      {!expanded && <div className="absolute bottom-0 left-0 w-full h-layout-09 bg-gradient-to-t from-white to-transparent" />}
      {children}
    </div>
  );
};
