import { Typography } from '@components/typography';
import type { RadioGroupProps } from './radio-group.types';

export const RadioGroup = <S,>({ name, register, label, options }: RadioGroupProps<S>) => (
  <fieldset className="flex flex-col flex-grow min-h-0">
    <legend className="h-auto mb-layout-04">
      <Typography variant="title" size="S">
        {label}
      </Typography>
    </legend>
    <div className="flex-grow flex flex-col gap-layout-02 overflow-y-auto overflow-x-hidden scrollbar-none">
      <div className="min-h-[400px] w-full bg-red-500" />
      <div className="min-h-[400px] w-full bg-red-500" />
      <div className="min-h-[400px] w-full bg-red-500" />
      <div className="min-h-[400px] w-full bg-red-500" />

      <div className="min-h-[400px] w-full bg-red-500" />

      <div className="min-h-[400px] w-full bg-red-500" />

      <div className="min-h-[400px] w-full bg-red-500" />
      {/* {options.map((props, i) => (
        // <Radio key={`${name}-${i}`} name={name} register={register} {...props} />
        <div key={`${name}-${i}`} className="w-full bg-red-300">
          Test
        </div>
      ))} */}
    </div>
  </fieldset>
);
