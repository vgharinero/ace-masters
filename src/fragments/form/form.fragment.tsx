'use client';

import { newGroup, newGroupSchema } from '@actions/group';
import { Input } from '@components/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { useHookFormAction } from '@next-safe-action/adapter-react-hook-form/hooks';
import type { Schema } from 'zod';
import type { FormProps } from './form.types';

export const Form = <ServerError, S extends Schema, BAS extends readonly Schema[], CVE, CBAVE, Data>({
  action,
  resolver,
  children,
}: FormProps<ServerError, S, BAS, CVE, CBAVE, Data>) => {
  const { form, handleSubmitWithAction, resetFormAndAction } = useHookFormAction(newGroup, zodResolver(newGroupSchema), {
    formProps: {
      mode: 'onChange',
    },
    actionProps: {
      onSuccess: () => {
        window.alert('Form handled correctly!');
        resetFormAndAction();
      },
    },
  });

  return (
    <form onSubmit={handleSubmitWithAction}>
      <Input {...form.register("groupName")} name="" placeholder=""/>
      {/* {Children.map(children, (child) => {
        return child.props.name
          ? createElement(child.type, {
              ...{
                ...child.props,
                register: form.register,
                key: child.props.name,
                error: form.formState.errors[child.props.name],
              },
            })
          : child;
      })} */}
      {/* TODO: improve */}
      {form.formState.errors.root ? <p>{form.formState.errors.root.message}</p> : null}
    </form>
  );
};
