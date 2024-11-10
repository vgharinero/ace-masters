'use client';

import { useAuth } from '@ace/contexts/auth';

const HomePage = () => {
  const { authUser } = useAuth();

  return (
    <div>
      {authUser &&
        Object.entries(authUser).map((k, v) => (
          <div key={k[0]}>
            {k}: {v}
          </div>
        ))}
    </div>
  );
};

export default HomePage;
