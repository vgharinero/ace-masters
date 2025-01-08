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

export type InputVariant = Exclude<InputProps<any>['variant'], undefined>;

type BaseInputProps<N extends string> = {
  name: N;
  placeholder: string;
  //register?: UseFormRegister<N>;
  label?: string;
  helper?: string;
  error?: boolean;
  disabled?: boolean;
  required?: boolean;
};

export type InputProps<N extends string> = (
  | { variant: 'search'; label?: never }
  | { variant?: 'text-field' | 'text-area' | 'select' | 'password'; label?: string }
) &
  BaseInputProps<N>;
