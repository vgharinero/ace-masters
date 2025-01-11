'use client';

import { Button } from '@components/button';
import { Icon } from '@components/icon';
import { Typography } from '@components/typography';
import { useCopyToClipboard } from '@uidotdev/usehooks';

export const InviteMorePeopleCard = ({ groupId, onClose }: { groupId: string; onClose?: () => void }) => {
  const [, copyToClipboard] = useCopyToClipboard();

  const handleClick = async () => {
    await copyToClipboard(groupId);
    onClose?.();
  };

  return (
    <div className="w-72 bg-background-base border-width-m border-content-low rounded-l p-layout-04 flex flex-col gap-layout-04">
      <Typography variant="body" size="L">
        Invita a más gente a tu equipo
      </Typography>
      <div className="flex flex-col gap-layout-01">
        <Typography variant="body" size="S" color="text-content-mid">
          Este es el ID del equipo
        </Typography>
        <div className="w-full flex justify-between px-layout-03 py-layout-04 border-width-m border-low rounded-m bg-background-base">
          <Typography variant="body" size="M">
            {groupId}
          </Typography>
          <Icon variant="groups" fill="text-content-mid" />
        </div>
      </div>
      <Button label="Compartir ID" width="fill" onClick={handleClick} />
    </div>
  );
};
