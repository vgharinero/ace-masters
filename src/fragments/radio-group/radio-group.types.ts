import type { RadioProps } from '@components/radio';
import type { Infer, Schema } from 'next-safe-action/adapters/types';
import type { Path, UseFormRegister } from 'react-hook-form';

export type RadioGroupProps<S> = {
  name: Path<S extends Schema ? Infer<S> : never>;
  register?: UseFormRegister<S extends Schema ? Infer<S> : never>;
  label: string;
  options: Omit<RadioProps<S>, 'name'>[];
  onClick?: () => void;
};
