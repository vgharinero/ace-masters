import { PATHS } from '@constants/paths';
import { TabGroup } from '@fragments/tab-group';
import { UpdateNotice } from '@fragments/update-notice';
import type { PropsWithChildren } from 'react';

const PrivateLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex flex-col h-full">
      <main className="flex-grow overflow-hidden">
        <div className="relative p-layout-04 pb-0 h-full">{children}</div>
      </main>
      <footer className="relative">
        <UpdateNotice />
        <TabGroup
          tabs={[
            { label: 'Inicio', icon: 'home', href: PATHS.TOURNAMENTS },
            { label: 'Grupos', icon: 'groups', href: PATHS.GROUPS },
            { label: 'Perfil', icon: 'profile', href: PATHS.PROFILE },
          ]}
        />
      </footer>
    </div>
  );
};

export default PrivateLayout;
