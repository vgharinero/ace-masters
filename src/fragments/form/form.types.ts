import type { InputProps } from '@components/input';
import type { Infer, Schema } from 'next-safe-action/adapters/types';
import type { HookSafeActionFn } from 'next-safe-action/hooks';
import type { ReactElement } from 'react';

export type FormProps<ServerError, S extends Schema, BAS extends readonly Schema[], CVE, CBAVE, Data> = {
  action: HookSafeActionFn<ServerError, S, BAS, CVE, CBAVE, Data>;
  schema: S;
  inputs: InputProps<S>[];
  children: (inputs: Record<keyof Infer<S>, ReactElement>) => ReactElement;
};
