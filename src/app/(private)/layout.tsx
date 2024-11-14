import { PATHS } from '@constants/paths';
import { TabGroup } from '@fragments/tab-group';
import type { PropsWithChildren } from 'react';

const PrivateLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-grow overflow-hidden">
        <section className="relative flex-grow p-[16px] h-full">{children}</section>
      </div>
      <footer>
        <TabGroup
          tabs={[
            { label: 'Inicio', icon: 'home', href: PATHS.HOME },
            { label: 'Grupos', icon: 'three_rows', href: PATHS.GROUPS },
            { label: 'Perfil', icon: 'user', href: PATHS.PROFILE },
          ]}
        />
      </footer>
    </div>
  );
};

export default PrivateLayout;
