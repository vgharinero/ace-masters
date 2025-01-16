import type { Infer, Schema } from 'next-safe-action/adapters/types';
import type { Path, UseFormRegister } from 'react-hook-form';

export type InputProps<S> = {
  variant?: 'text-field' | 'text-area' | 'select' | 'password' | 'search';
  name: Path<S extends Schema ? Infer<S> : never>;
  register?: UseFormRegister<S extends Schema ? Infer<S> : never>;
  placeholder: string;
  label?: string;
  helper?: string;
  error?: boolean;
  disabled?: boolean;
  required?: boolean;
};
