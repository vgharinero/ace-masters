'use client';

import { joinGroup, newGroup } from '@actions/group';
import { joinGroupSchema, newGroupSchema } from '@actions/group/schema';
import { Button } from '@components/button';
import { Header } from '@components/header';
import { Modal } from '@components/modal';
import { useLoading } from '@contexts/loading';
import { Form } from '@fragments/form';
import { useEffect, useState } from 'react';

export const GroupsEmptyState = () => {
  const [isNewGroupModalOpen, setIsNewGroupModalOpen] = useState(false);
  const [isJoinGroupModalOpen, setIsJoinGroupModalOpen] = useState(false);
  const [_, setIsModalTransitioning] = useState(false); // When to use this?
  const { showLoading } = useLoading();

  useEffect(() => {
    showLoading();
  }, []);

  return (
    <div className="flex flex-col w-full h-full overflow-y-clip">
      <Header title="Crea un grupo o únete a él" />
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
        <Form
          action={newGroup}
          schema={newGroupSchema}
          inputs={[{ name: 'groupName', placeholder: 'Escribe el nombre del grupo', required: true }]}
          children={({ groupName }) => (
            <>
              {groupName}
              <footer className="fixed inset-x-0 bottom-0 bg-background-base px-layout-04 py-layout-03 border-t-width-m border-low">
                <Button width="fill" label="Continuar" type="submit" />
              </footer>
            </>
          )}
        />
      </Modal>
      <Modal
        header="Introduce el ID del grupo"
        isOpen={isJoinGroupModalOpen}
        setIsTransitioning={setIsModalTransitioning}
        handleOnClose={() => setIsJoinGroupModalOpen(false)}
        showCloseIcon
      >
        <Form
          action={joinGroup}
          schema={joinGroupSchema}
          inputs={[{ name: 'groupId', placeholder: 'Escribe el ID del grupo', required: true }]}
          children={({ groupId }) => (
            <>
              {groupId}
              <footer className="fixed inset-x-0 bottom-0 bg-background-base px-layout-04 py-layout-03 border-t-width-m border-low">
                <Button width="fill" label="Unirme al grupo" type="submit" />
              </footer>
            </>
          )}
        />
      </Modal>
    </div>
  );
};
