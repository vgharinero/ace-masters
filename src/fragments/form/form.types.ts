import type { InputProps } from '@components/input';
import type { Infer, Schema } from 'next-safe-action/adapters/types';
import type { HookSafeActionFn } from 'next-safe-action/hooks';
import type { ReactElement } from 'react';
import type { Resolver } from 'react-hook-form';

export type FormProps<ServerError, S extends Schema, BAS extends readonly Schema[], CVE, CBAVE, Data, R extends string> = {
  action: HookSafeActionFn<ServerError, S, BAS, CVE, CBAVE, Data>;
  resolver: Resolver<Infer<S>>;
  inputs: Record<R, InputProps<S>>;
  children: (inputs: keyof R) => ReactElement;
};
