import type { Infer, Schema } from 'next-safe-action/adapters/types';
import type { ReactNode } from 'react';
import type { Path, UseFormRegister } from 'react-hook-form';

export type RadioProps<S> = {
  name: Path<S extends Schema ? Infer<S> : never>;
  register?: UseFormRegister<S extends Schema ? Infer<S> : never>;
  option: ReactNode;
  value: string | number;
  onClick?: () => void;
};
