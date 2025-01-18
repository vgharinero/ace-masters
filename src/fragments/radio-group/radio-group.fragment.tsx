import { Typography } from '@components/typography';
import type { RadioGroupProps } from './radio-group.types';
import { Radio } from '@components/radio';

export const RadioGroup = <S,>({ name, register, label, options, onClick }: RadioGroupProps<S>) => (
  <fieldset className="flex flex-col flex-grow min-h-0">
    <legend className="h-auto mb-layout-04">
      <Typography variant="title" size="S">
        {label}
      </Typography>
    </legend>
    <div className="flex-grow flex flex-col gap-layout-02 overflow-auto scrollbar-none touch-pan-y">
      {options.map((props, i) => (
        <Radio key={`${name}-${i}`} name={name} register={register} onClick={onClick} {...props} />
      ))}
    </div>
  </fieldset>
);
