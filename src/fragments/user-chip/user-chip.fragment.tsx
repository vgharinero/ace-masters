'use client';

import { Button } from '@components/button';
import { Typography } from '@components/typography';
import { useUser } from '@contexts/user';
import { logout } from '@firebase/auth/client';
import { DropdownMenu } from '@fragments/dropdown-menu';
import { useAsync } from '@hooks/useAsync';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { UserChipProps } from './user-chip.types';

export const UserChip = ({}: UserChipProps) => {
  const router = useRouter();
  const { user } = useUser();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [handleLogout, ,] = useAsync(async () => {
    await logout();
    router.refresh();
  });

  if (!user) {
    return null;
  }

  return (
    <div className="flex p-layout-00 items-center justify-between mb-layout-05">
      <div className="flex gap-layout-04">
        <Image src={user.avatar} width="48" height="48" className="rounded-full" alt="user profile picture" priority />
        <div className="flex flex-col justify-center">
          <Typography variant="label" size="L">
            {user.fullname}
          </Typography>
          <Typography variant="label" size="M" color="text-content-low">
            {user.nickname}
          </Typography>
        </div>
      </div>
      <div className="relative">
        <Button variant="tertiary" icon="more" onClick={() => setIsMenuOpen(true)} />
        <DropdownMenu
          items={[{ label: 'Cerrar sesión', color: 'text-danger-high', onClick: handleLogout }]}
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          width="w-[180px]"
        />
      </div>
    </div>
  );
};
