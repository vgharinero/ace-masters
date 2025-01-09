'use client';

import { Input } from '@components/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { useHookFormAction } from '@next-safe-action/adapter-react-hook-form/hooks';
import type { Infer } from 'next-safe-action/adapters/types';
import { useRouter } from 'next/navigation';
import { type ReactElement } from 'react';
import type { Schema } from 'zod';
import type { FormProps } from './form.types';

export const Form = <ServerError, S extends Schema, BAS extends readonly Schema[], CVE, CBAVE, Data>({
  action,
  schema,
  inputs,
  children,
}: FormProps<ServerError, S, BAS, CVE, CBAVE, Data>) => {
  const router = useRouter();
  const { form, handleSubmitWithAction, resetFormAndAction } = useHookFormAction(action, zodResolver(schema), {
    actionProps: {
      onExecute: () => {

      },
      onSuccess: () => {
        resetFormAndAction();
        router.refresh();
      },
    },
  });

  const enrichedInputs = inputs.reduce(
    (acc, props) => {
      acc[props.name] = (
        <Input
          key={props.name}
          register={form.register}
          helper={form.formState.errors[props.name]?.message?.toString()}
          error={form.formState.errors[props.name] !== undefined}
          {...props}
        />
      );
      return acc;
    },
    {} as Record<keyof Infer<S>, ReactElement>,
  );

  return (
    <form onSubmit={handleSubmitWithAction}>
      {children(enrichedInputs)}
      {form.formState.errors.root ? <p>{form.formState.errors.root.message}</p> : null}
    </form>
  );
};
