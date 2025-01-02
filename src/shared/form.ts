import type { FormEvent } from "react";

export const submit =
  <I>(execute: (input: I) => void, extra: Partial<I> = {}) =>
  (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    
    const input = <I>{ ...Object.fromEntries(formData), ...extra };
    execute(input);
  };