import type { InputProps } from './input.types';
import { clsx } from 'clsx';

// export const Input = ({ name, placeholder, type = 'text', width = 'fill', label, helper, error, disabled, required }: InputProps) => (
//   <div className={`flex flex-col gap-[4px] text-content-high ${width === 'fill' ? 'w-full' : `${width}px`} ${disabled ? 'opacity-25' : ''}`}>
//     <label htmlFor={name}>{label}</label>
//     <input
//       name={name}
//       type={type}
//       placeholder={placeholder}
//       className={`min-w-[156px] h-[48px] rounded-[8px] px-[16px] border-[1px] outline-none disabled:opacity-25 ${
//         error ? 'border-semantic-danger' : 'border-background-low focus-within:border-semantic-primary'
//       }`}
//       required={required}
//     />
//     {helper && <div className={`${error ? 'text-semantic-danger' : 'text-content-mid'}`}>{helper}</div>}
//   </div>
// );

export const Input = ({ variant = 'text-field' }: InputProps) => {
  const classes = clsx(
    'bg-background-base',
    'rounded-m',
    'border-s',
    'border-content-high',
    'px-layout-03',
    'py-layout-04',
    variant,
  )

   return <div>
      <input className={classes}/>
   </div>
}