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

import type { Infer } from "next-safe-action/adapters/types";
import type { UseFormRegister } from "react-hook-form";
import type { Schema, ZodTypeDef } from "zod";

export type InputVariant = Exclude<InputProps['variant'], undefined>;

type BaseInputProps<S> = {
  name: string;
  register: UseFormRegister<S extends Schema<any, ZodTypeDef, any> ? Infer<S> : any>;
  placeholder: string;
  label?: string;
  helper?: string;
  error?: boolean;
  disabled?: boolean;
  required?: boolean;
};

export type InputProps<S> = ({ variant: 'search'; label?: never } | { variant?: 'text-field' | 'text-area' | 'select' | 'password'; label?: string }) &
  BaseInputProps<S>;
