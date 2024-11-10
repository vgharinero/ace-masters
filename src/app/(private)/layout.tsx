import { TabGroup } from '@ace/components/tabs';
import { PATHS } from '@ace/constants/paths';
import { PropsWithChildren } from 'react';

const HomeLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex flex-col h-full">
      <section className="flex-1 bg-background-base">{children}</section>
      <footer>
        <TabGroup
          tabs={[
            { label: 'Inicio', href: PATHS.HOME },
            { label: 'Grupos', href: PATHS.GROUPS },
            { label: 'Perfil', href: PATHS.PROFILE },
          ]}
        />
      </footer>
    </div>
  );
};

export default HomeLayout;
