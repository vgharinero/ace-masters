import { Button } from '@ace/components/button';
import { logout } from '@ace/firebase/auth';
import { useRouter } from 'next/navigation';
import { FormEvent } from 'react';

const ProfilePage = () => {
  const router = useRouter();

  const handleLogout = async (event: FormEvent) => {
    event.preventDefault();
    await logout();
    router.refresh();
  };

  return (
    <>
      <Button label="Cerrar sesión" type="button" onClick={handleLogout} />
    </>
  );
};

export default ProfilePage;
