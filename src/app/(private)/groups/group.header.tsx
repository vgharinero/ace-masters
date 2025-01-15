'use client';

import { useExecute } from '@actions/client';
import { removeGroup } from '@actions/group';
import type { DropdownItemProps } from '@components/dropdown-item';
import { Header } from '@components/header';
import { InviteMorePeopleCard } from './group.invite-card';

export const GroupHeader = ({ groupId, name, members, isAdmin }: { groupId: string; name: string; members: number; isAdmin: boolean }) => {
  const { execute } = useExecute(removeGroup, { groupId });

  let items: Optional<DropdownItemProps[]>;
  if (isAdmin) {
    items = [
      {
        label: 'Eliminar grupo',
        onClick: execute,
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
