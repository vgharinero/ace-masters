'use client';

import { joinGroup, newGroup } from '@actions/group';
import { Button } from '@components/button';
import { Header } from '@components/header';
import { Input } from '@components/input';
import { Modal } from '@components/modal';
import { submit } from '@shared/form';
import { useAction } from 'next-safe-action/hooks';
import { useState } from 'react';

type ModalContentProps = {
  inputName: string;
  placeholder: string;
  buttonLabel: string;
};

const ModalContent = ({ inputName, placeholder, buttonLabel }: ModalContentProps) => (
  <>
    <Input name={inputName} placeholder={placeholder} required />
    <footer className="fixed inset-x-0 bottom-0 bg-background-base px-layout-04 py-layout-03 border-t-width-m border-low">
      <Button width="fill" label={buttonLabel} type="submit" />
    </footer>
  </>
);

export const GroupsEmptyState = () => {
  const [isNewGroupModalOpen, setIsNewGroupModalOpen] = useState(false);
  const [isJoinGroupModalOpen, setIsJoinGroupModalOpen] = useState(false);
  const [isModalTransitioning, setIsModalTransitioning] = useState(false); // When to use this?

  const { execute: executeNewGroup } = useAction(newGroup, )
  const { execute: executeJoinGroup } = useAction(joinGroup, )

  return (
    <div className="flex flex-col h-full overflow-y-clip">
      <Header>Crea un grupo o únete a él</Header>
      <div className="flex-grow flex flex-col gap-layout-02 justify-center items-center">
        <Button label="Crear mi grupo" onClick={() => setIsNewGroupModalOpen(true)} />
        <Button label="Unirme a un grupo" variant="secondary" onClick={() => setIsJoinGroupModalOpen(true)} />
      </div>
      <Modal
        header="Nombre del grupo"
        isOpen={isNewGroupModalOpen}
        setIsTransitioning={setIsModalTransitioning}
        handleOnClose={() => setIsNewGroupModalOpen(false)}
        showCloseIcon
      >
        <form onSubmit={submit(executeNewGroup)}>
          <ModalContent inputName="groupName" placeholder="Escribe el nombre del grupo" buttonLabel="Continuar" />
        </form>
      </Modal>
      <Modal
        header="Introduce el ID del grupo"
        isOpen={isJoinGroupModalOpen}
        setIsTransitioning={setIsModalTransitioning}
        handleOnClose={() => setIsJoinGroupModalOpen(false)}
        showCloseIcon
      >
        <form onSubmit={submit(executeJoinGroup)}>
          <ModalContent inputName="groupId" placeholder="Escribe el ID del grupo" buttonLabel="Unirme al grupo" />
        </form>
      </Modal>
    </div>
  );
};
