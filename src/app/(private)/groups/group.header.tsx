'use client';

import { removeGroup } from '@actions/group';
import { Header } from '@components/header';
import { InviteMorePeopleCard } from './group.invite-card';

export const GroupHeader = ({ groupId, name, members, isAdmin }: { groupId: string; name: string; members: number; isAdmin: boolean }) => (
  <Header
    title={name}
    subtitle={`${members} miembro${members > 1 ? 's' : ''}`}
    items={
      isAdmin
        ? [
            // { label: 'Editar grupo', onClick: () => console.log('editar') },
            {
              label: 'Invitar amigos',
              withModal: { position: 'center', content: (hideModal) => <InviteMorePeopleCard groupId={groupId} onClose={hideModal} /> },
            },
            { label: 'Eliminar grupo', onClick: () => removeGroup({ groupId }), color: 'text-danger-high' },
          ]
        : undefined
    }
  />
);
