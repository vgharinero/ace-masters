import { useCallback, useState } from 'react';

export const useAsync = (
  asyncFunction: () => Promise<unknown>,
): [() => Promise<void>, boolean, boolean, Optional<Error>] => {
  const [error, setError] = useState<Error>();
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = useCallback(async () => {
    setLoading(true);
    setDone(false);
    setError(undefined);
    asyncFunction()
      .then(() => setDone(true))
      .catch(setError)
      .finally(() => setLoading(false));
  }, [asyncFunction]);

  return [handle, done, loading, error];
};
