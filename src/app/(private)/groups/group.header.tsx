'use client';

import { Header } from '@components/header';

export const GroupHeader = ({ name, members }: { name: string; members: number }) => (
  <Header
    title={name}
    subtitle={`${members} miembro${members > 1 ? 's' : ''}`}
    items={[
      { label: 'Editar grupo', onClick: () => console.log('editar') },
      { label: 'Invitar amigos', onClick: () => 'invitar' },
      { label: 'Eliminar grupo', onClick: () => 'eliminar', color: 'text-danger-high' },
    ]}
  />
);
