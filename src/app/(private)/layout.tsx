import { PATHS } from '@constants/paths';
import { TabGroup } from '@fragments/tab-group';
import type { PropsWithChildren } from 'react';

const PrivateLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex flex-col h-full">
      <main className="flex-grow overflow-hidden">
        <div className="relative p-layout-04 pb-0 h-full">{children}</div>
      </main>
      <footer>
        <TabGroup
          tabs={[
            { label: 'Inicio', icon: 'circle_check', href: PATHS.TOURNAMENTS },
            { label: 'Grupos', icon: 'menu', href: PATHS.GROUPS },
            { label: 'Perfil', icon: 'chevron_right', href: PATHS.PROFILE },
          ]}
        />
      </footer>
    </div>
  );
};

export default PrivateLayout;
