'use client';

import type { RadioProps } from './radio.types';

export const Radio = <S,>({ name, register, option, value, onClick }: RadioProps<S>) => (
  <label className="relative bg-background-base py-layout-03 px-layout-04 rounded-m border-width-m border-low last:mb-layout-08 has-[:checked]:border-highlight-high">
    <input className="absolute inset-0 invisible" type="radio" name={name} value={value} {...register?.(name)} onClick={onClick} />
    {option}
  </label>
);
