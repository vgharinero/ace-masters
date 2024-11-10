'use client';

import { useAuth } from '@ace/contexts/auth';

const HomePage = () => {
  const { authUser } = useAuth();

  return <div>{authUser && <div>{JSON.stringify(authUser)}</div>}</div>;
};

export default HomePage;
