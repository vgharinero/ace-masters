'use client';

import { Header } from '@components/header';
import { Input, type InputProps } from '@components/input';
import { useLoading } from '@contexts/loading';
import { RadioGroup, type RadioGroupProps } from '@fragments/radio-group';
import { zodResolver } from '@hookform/resolvers/zod';
import { useHookFormAction } from '@next-safe-action/adapter-react-hook-form/hooks';
import type { Infer } from 'next-safe-action/adapters/types';
import { useRouter } from 'next/navigation';
import { type PropsWithChildren, type ReactElement, type ReactNode } from 'react';
import type { Schema } from 'zod';
import type { FormProps } from './form.types';

const isRadioProps = <S,>(props: InputProps<S> | RadioGroupProps<S>): props is RadioGroupProps<S> => (props as any).options !== undefined;

export const Form = <ServerError, S extends Schema, BAS extends readonly Schema[], CVE, CBAVE, Data>({
  action,
  schema,
  inputs,
  render: children,
}: FormProps<ServerError, S, BAS, CVE, CBAVE, Data>) => {
  const router = useRouter();
  const { showLoading, hideLoading } = useLoading();

  const { form, handleSubmitWithAction, resetFormAndAction } = useHookFormAction(action, zodResolver(schema), {
    actionProps: {
      onError: (err) => {
        console.log(err);
      },
      onExecute: () => {
        showLoading();
      },
      onSettled: () => {
        hideLoading();
      },
      onSuccess: () => {
        resetFormAndAction();
        router.refresh();
      },
    },
  });

  const enrichedInputs = inputs.reduce(
    (acc, props) => {
      acc[props.name] = isRadioProps(props) ? (
        <RadioGroup key={props.name} register={form.register} {...props} />
      ) : (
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
    <form onSubmit={handleSubmitWithAction} className="flex flex-col flex-grow min-h-0">
      {children(enrichedInputs)}
      {form.formState.errors.root ? <p>{form.formState.errors.root.message}</p> : null}
    </form>
  );
};

// TODO: makes sense here? Maybe modal?
export const FormWrapper = ({ title, subtitle, children }: PropsWithChildren<{ title: string; subtitle?: ReactNode }>) => (
  <div className="w-dvw h-dvh bg-background-base-alt">
    <div className="flex flex-col px-layout-04 pt-layout-04 h-full">
      <div className="h-auto">
        <Header title={title} subtitle={subtitle} />
      </div>
      <div className="flex flex-grow flex-col min-h-0">{children}</div>
    </div>
  </div>
);
