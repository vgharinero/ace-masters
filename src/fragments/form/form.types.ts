import type { InputProps } from '@components/input';
import type { RadioGroupProps } from '@fragments/radio-group';
import type { Infer, Schema } from 'next-safe-action/adapters/types';
import type { HookSafeActionFn } from 'next-safe-action/hooks';
import type { ReactElement } from 'react';
import type { DeepPartial, DefaultValues } from 'react-hook-form';

export type FormProps<ServerError, S extends Schema, BAS extends readonly Schema[], CVE, CBAVE, Data> = {
  action: HookSafeActionFn<ServerError, S, BAS, CVE, CBAVE, Data>;
  schema: S;
  inputs: (InputProps<S> | RadioGroupProps<S>)[];
  render: (inputs: Record<keyof Infer<S>, ReactElement>, watch?: DeepPartial<Infer<S>>) => ReactElement;
  defaultValues?: DefaultValues<Infer<S>>;
  /** Runs after the action succeeds, e.g. to close the modal holding the form. */
  onSuccess?: () => void;
};
