import { Typography } from '@components/typography';
import type { TextColor } from '@constants/colors';
import type { SectionTabProps } from './section-tab.types';

export const SectionTab = ({ label, selected, onSelected }: SectionTabProps) => {
  const color: TextColor = selected ? 'text-highlight-high' : 'text-content-mid';

  return (
    <div className="flex flex-1 justify-center py-layout-02 cursor-pointer" onClick={() => onSelected?.()}>
      <Typography variant="label" size="M" color={color}>
        {label}
      </Typography>
    </div>
  );
};
