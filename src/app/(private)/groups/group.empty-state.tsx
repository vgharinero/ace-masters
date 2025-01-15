import { Button } from '@components/button';
import { Header } from '@components/header';
import { WithModal } from '@fragments/modal';
import { JoinGroupForm, NewGroupForm } from './group.forms';

export const GroupsEmptyState = () => (
  <div className="flex flex-col w-full h-full overflow-y-clip">
    <Header title="Crea un grupo o únete a él" />
    <div className="flex-grow flex flex-col gap-layout-02 justify-center items-center">
      <WithModal position={['top-0']} content={<NewGroupForm />} animated="bottom_top" closeIcon>
        <Button label="Crear mi grupo" />
      </WithModal>
      <WithModal position={['top-0']} content={<JoinGroupForm />} animated="bottom_top" closeIcon>
        <Button label="Unirme a un grupo" variant="secondary" />
      </WithModal>
    </div>
  </div>
);
