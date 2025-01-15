import { Typography } from '@components/typography';
import type { SectionTabProps } from './section-tab.types';

export const SectionTab = ({ label, selected, onSelected }: SectionTabProps) => (
  <div className="flex flex-1 justify-center py-layout-02 cursor-pointer" onClick={() => onSelected?.()}>
    <Typography variant="label" size="M" color={selected ? 'text-highlight-high' : 'text-content-mid'}>
      {label}
    </Typography>
  </div>
);
