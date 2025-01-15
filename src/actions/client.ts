'use client';

import { useLoading } from '@contexts/loading';
import type { SafeActionFn } from 'next-safe-action';
import type { InferIn, InferInArray, Schema } from 'next-safe-action/adapters/types';

export const useExecute = <ServerError, S extends Optional<Schema>, BAS extends readonly Schema[], CVE, CBAVE, Data>(
  action: SafeActionFn<ServerError, S, BAS, CVE, CBAVE, Data>,
  input: S extends Schema ? InferIn<S> : void,
  bindArguments: InferInArray<BAS> = [] as never,
) => {
  const { showLoading, hideLoading } = useLoading();
  return {
    execute: () => {
      showLoading();
      action(...bindArguments, input).then(hideLoading);
    },
  };
};
