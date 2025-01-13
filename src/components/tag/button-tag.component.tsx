'use client';

import { getBaseClasses } from '@components/tag/tag.component';
import type { BaseTagProps } from '@components/tag/tag.types';
import { clsx } from 'clsx';
import { useState } from 'react';

export const ButtonTag = ({ children }: Partial<BaseTagProps>) => {
  const [selected, setSelected] = useState(false);
  const buttonClasses = clsx(
    getBaseClasses(),
    'selectable',
    selected ? ['text-content-on', 'bg-background-high', 'text-content-on'] : ['text-content-mid', 'bg-background-low'],
  );

  return (
    <button className={buttonClasses} onClick={() => setSelected((selected) => !selected)}>
      {children}
    </button>
  );
};
