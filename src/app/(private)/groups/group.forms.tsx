'use client';

import { joinGroup, newGroup, updateGroup } from '@actions/group';
import { joinGroupSchema, newGroupSchema, updateGroupSchema } from '@actions/group/schema';
import { SubmitButton } from '@components/button';
import { Form, FormWrapper } from '@fragments/form';

export const NewGroupForm = () => (
  <FormWrapper title="Nombre del grupo">
    <Form
      action={newGroup}
      schema={newGroupSchema}
      inputs={[{ name: 'groupName', placeholder: 'Escribe el nombre del grupo', required: true }]}
      render={({ groupName }) => (
        <>
          {groupName}
          <SubmitButton label="Continuar" />
        </>
      )}
    />
  </FormWrapper>
);

export const JoinGroupForm = () => (
  <FormWrapper title="Introduce el ID del grupo">
    <Form
      action={joinGroup}
      schema={joinGroupSchema}
      inputs={[{ name: 'groupId', placeholder: 'Escribe el ID del grupo', required: true }]}
      render={({ groupId }) => (
        <>
          {groupId}
          <SubmitButton label="Unirme al grupo" />
        </>
      )}
    />
  </FormWrapper>
);

export const EditGroupForm = ({ groupId, name, onDone }: { groupId: string; name: string; onDone: () => void }) => (
  <FormWrapper title="Nombre del grupo">
    <Form
      action={updateGroup.bind(null, groupId)}
      schema={updateGroupSchema}
      defaultValues={{ groupName: name }}
      onSuccess={onDone}
      inputs={[{ name: 'groupName', placeholder: 'Escribe el nombre del grupo', required: true }]}
      render={({ groupName }) => (
        <>
          {groupName}
          <SubmitButton label="Guardar cambios" />
        </>
      )}
    />
  </FormWrapper>
);
