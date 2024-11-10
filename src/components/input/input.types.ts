import type { HTMLInputTypeAttribute } from 'react';

export type InputProps = {
  placeholder: string;
  name: string;
  width?: 'fill' | number;
  type?: HTMLInputTypeAttribute;
  label?: string;
  helper?: string;
  error?: boolean;
  disabled?: boolean;
  required?: boolean;
};
