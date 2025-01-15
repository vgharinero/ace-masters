'use client';

import { execute } from '@actions/client';
import { removeGroup } from '@actions/group';
import type { DropdownItemProps } from '@components/dropdown-item';
import { Header } from '@components/header';
import { InviteMorePeopleCard } from './group.invite-card';

export const GroupHeader = ({ groupId, name, members, isAdmin }: { groupId: string; name: string; members: number; isAdmin: boolean }) => {
  let items: Optional<DropdownItemProps[]>;
  if (isAdmin) {
    items = [
      {
        label: 'Eliminar grupo',
        onClick: () => execute(removeGroup, { groupId }),
        color: 'text-danger-high',
      },
    ];
    if (members > 1) {
      items.push({
        label: 'Invitar amigos',
        withModal: {
          position: ['absolute-x-centered', 'absolute-y-centered'],
          content: (hideModal) => <InviteMorePeopleCard groupId={groupId} onClose={hideModal} />,
        },
      });
    }
  }

  return <Header title={name} subtitle={`${members} miembro${members > 1 ? 's' : ''}`} items={items} />;
};
