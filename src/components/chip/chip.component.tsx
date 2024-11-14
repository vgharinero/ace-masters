import type { ChipProps } from './chip.types';
export const Chip = ({ label, background, color }: ChipProps) => (
  <div className={`w-fit px-[8px] py-[4px] rounded-[12px] ${background} ${color}`}>{label}</div>
);
