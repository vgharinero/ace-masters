'use client';

import { Header } from '@components/header';
import { Input, type InputProps } from '@components/input';
import { useLoading } from '@contexts/loading';
import { RadioGroup, type RadioGroupProps } from '@fragments/radio-group';
import { zodResolver } from '@hookform/resolvers/zod';
import { useHookFormAction } from '@next-safe-action/adapter-react-hook-form/hooks';
import type { Infer } from 'next-safe-action/adapters/types';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type PropsWithChildren, type ReactElement, type ReactNode } from 'react';
import type { DeepPartial } from 'react-hook-form';
import type { Schema } from 'zod';
import type { FormProps } from './form.types';

const isRadioProps = <S,>(props: InputProps<S> | RadioGroupProps<S>): props is RadioGroupProps<S> => 'options' in props;

export const Form = <ServerError, S extends Schema, BAS extends readonly Schema[], CVE, CBAVE, Data>({
  action,
  schema,
  inputs,
  render,
  defaultValues,
  onSuccess,
}: FormProps<ServerError, S, BAS, CVE, CBAVE, Data>) => {
  const router = useRouter();
  const { showLoading, hideLoading } = useLoading();
  const [formValues, setFormValues] = useState<DeepPartial<Infer<S>>>(defaultValues ?? ({} as never));

  const { form, handleSubmitWithAction, resetFormAndAction } = useHookFormAction(action, zodResolver(schema), {
    formProps: {
      defaultValues,
    },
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
        onSuccess?.();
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

  useEffect(() => {
    const subscription = form.watch((values) => setFormValues(values));
    return () => subscription.unsubscribe();
  });

  return (
    <form onSubmit={handleSubmitWithAction} className="flex flex-col flex-grow min-h-0">
      {render(enrichedInputs, formValues)}
      {form.formState.errors.root ? <p>{form.formState.errors.root.message}</p> : null}
    </form>
  );
};

// TODO: makes sense here? Maybe modal?
// Change children by only form?
export const FormWrapper = ({ title, subtitle, children }: PropsWithChildren<{ title: string; subtitle?: ReactNode }>) => (
  // The padding keeps the content, and anything pinned to its bottom like the slide dots, above the home indicator
  <div className="w-dvw h-dvh pb-safe bg-background-base-alt">
    <div className="relative flex flex-col px-layout-04 pt-layout-04 h-full lg:max-w-[560px] lg:mx-auto lg:pt-layout-08">
      <div className="h-auto">
        <Header title={title} subtitle={subtitle} />
      </div>
      {children}
    </div>
  </div>
);
