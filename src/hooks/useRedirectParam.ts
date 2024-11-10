import { useSearchParams } from 'next/navigation';

export const useRedirectParam = (): Nullable<string> => {
  const params = useSearchParams();

  return params?.get('redirect') ?? null;
};
