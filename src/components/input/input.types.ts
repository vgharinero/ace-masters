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

export type InputVariant = Exclude<InputProps['variant'], undefined>;

type BaseInputProps = {
  name: string;
  placeholder: string;
  label?: string;
  helper?: string;
  error?: boolean;
  disabled?: boolean;
};

export type InputProps = ({ variant: 'search'; label?: never } | { variant?: 'text-field' | 'text-area' | 'select' | 'password'; label?: string }) &
  BaseInputProps;
