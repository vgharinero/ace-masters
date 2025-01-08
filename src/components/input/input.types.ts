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

import type { Infer, Schema } from "next-safe-action/adapters/types";
import type { Path, UseFormRegister } from "react-hook-form";

export type InputVariant = Exclude<InputProps<any>['variant'], undefined>;

type BaseInputProps<S extends Schema> = {
  name: Path<Infer<S>>;
  placeholder: string;
  register?: UseFormRegister<Infer<S>>;
  label?: string;
  helper?: string;
  error?: boolean;
  disabled?: boolean;
  required?: boolean;
};

export type InputProps<S extends Schema> = (
  | { variant: 'search'; label?: never }
  | { variant?: 'text-field' | 'text-area' | 'select' | 'password'; label?: string }
) &
  BaseInputProps<S>;
