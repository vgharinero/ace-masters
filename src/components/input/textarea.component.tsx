'use client';

import type { InputProps } from '@components/input/input.types';
import { useRef } from 'react';
import { getClasses } from './input.utilities';

export const TextArea = <S,>({ name, register, placeholder, error, disabled, required }: InputProps<S>) => {
  const classes = getClasses(error, disabled);
  const ref = useRef<HTMLTextAreaElement>(null);

  const handleInput = () => {
    const textarea = ref.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight + 2}px`;
    }
  };

  return (
    <textarea
      {...register?.(name)}
      name={name}
      ref={ref}
      className={classes}
      onChange={handleInput}
      placeholder={placeholder}
      disabled={disabled}
      required={required}
    />
  );
};
