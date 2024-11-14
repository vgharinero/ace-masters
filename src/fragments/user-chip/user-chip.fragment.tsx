'use client';

import { Icon } from '@components/icon';
import { Typography } from '@components/typography';
import { useUser } from '@contexts/user';
import Image from 'next/image';
import type { UserChipProps } from './user-chip.types';

export const UserChip = ({}: UserChipProps) => {
  // const router = useRouter();
  const { user } = useUser();

  // const [handleLogout, hasLogout, isLogoutLoading] = useAsync(async () => {
  //   await logout();
  //   router.refresh();
  // });

  if (!user) {
    return null;
  }

  return (
    <div className="flex p-layout-00 items-center justify-between">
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
      <Icon variant="options_horizontal" fill="text-highlight-high" />
    </div>
  );
};
