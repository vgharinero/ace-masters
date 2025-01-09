// export type InputProps = {
//   placeholder: string;
//   name: string;
//   width?: 'fill' | number;
//   type?: HTMLInputTypeAttribute;
//   label?: string;
//   helper?: string;
//   error?: boolean;
//   disabled?: boolean;
//   required?: boolean;
// };

import type { Infer, Schema } from 'next-safe-action/adapters/types';
import type { Path, UseFormRegister } from 'react-hook-form';

export type InputVariant = Exclude<InputProps<any>['variant'], undefined>;

type BaseInputProps<S> = {
  name: Path<S extends Schema ? Infer<S> : any>;
  placeholder: string;
  register?: UseFormRegister<S extends Schema ? Infer<S> : any>;
  label?: string;
  helper?: string;
  error?: boolean;
  disabled?: boolean;
  required?: boolean;
};

export type InputProps<S> = ({ variant: 'search'; label?: never } | { variant?: 'text-field' | 'text-area' | 'select' | 'password'; label?: string }) &
  BaseInputProps<S>;
