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

export type InputVariant = 'text-field' | 'text-area' | 'select' | 'password' | 'search'

export type InputProps = {
  variant?: InputVariant;
  label?: string;
  helper?: string;
}