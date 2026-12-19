'use client';

import { useExecute } from '@actions/client';
import { leaveGroup, removeGroup } from '@actions/group';
import type { DropdownItemProps } from '@components/dropdown-item';
import { Header } from '@components/header';
import { Dialog } from '@fragments/dialog';
import { EditGroupForm } from './group.forms';
import { InviteMorePeopleCard } from './group.invite-card';

export const GroupHeader = ({ groupId, name, members, isAdmin }: { groupId: string; name: string; members: number; isAdmin: boolean }) => {
  const { execute: executeRemove } = useExecute(removeGroup, { groupId });
  const { execute: executeLeave } = useExecute(leaveGroup, { groupId });

  let items: DropdownItemProps[];
  if (isAdmin) {
    items = [
      {
        label: 'Editar grupo',
        withModal: {
          position: ['top-0'],
          animated: 'bottom_top',
          closeIcon: true,
          resetOnClose: true,
          content: (hideModal) => <EditGroupForm groupId={groupId} name={name} onDone={hideModal} />,
        },
      },
    ];
    // With a single member the invite card is already shown below the leaderboard
    if (members > 1) {
      items.push({
        label: 'Invitar amigos',
        withModal: {
          position: ['absolute-x-centered', 'absolute-y-centered'],
          content: (hideModal) => <InviteMorePeopleCard groupId={groupId} onClose={hideModal} />,
        },
      });
    }
    items.push({ label: 'Eliminar grupo', onClick: executeRemove, color: 'text-danger-high' });
  } else {
    items = [
      {
        label: 'Abandonar grupo',
        color: 'text-danger-high',
        withModal: {
          position: ['top-0', 'left-0'],
          content: (hideModal) => (
            <Dialog
              title="¿Estás seguro de que quieres irte?"
              description={`Si te vas de ${name} perderás tus puntos en su clasificación. Para volver necesitarás que te pasen otra vez el ID del grupo.`}
              confirmLabel="Tu, que me voy"
              onCancel={hideModal}
              onConfirm={() => {
                hideModal();
                executeLeave();
              }}
            />
          ),
        },
      },
    ];
  }

  return <Header title={name} subtitle={`${members} miembro${members > 1 ? 's' : ''}`} items={items} />;
};
