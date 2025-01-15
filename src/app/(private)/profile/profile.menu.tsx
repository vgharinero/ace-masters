'use client';

import { updateNickname } from '@actions/user/index';
import { updateNicknameSchema } from '@actions/user/schema';
import { SubmitButton } from '@components/button';
import { useLoading } from '@contexts/loading';
import { logout } from '@firebase/auth/client';
import { DropdownMenu } from '@fragments/dropdown-menu';
import { Form, FormWrapper } from '@fragments/form';
import { useRouter } from 'next/navigation';

export const ProfileMenu = () => {
  const { showLoading, hideLoading } = useLoading();
  const router = useRouter();

  const handleLogout = async () => {
    showLoading();
    await logout();
    router.refresh();
    hideLoading(); // TODO: maybe we should use path interceptor?
  };

  return (
    <DropdownMenu
      items={[
        {
          label: 'Cambiar apodo',
          withModal: {
            position: ['top-0'],
            animated: 'bottom_top',
            closeIcon: true,
            content: (
              <FormWrapper title="Actualiza tu apodo">
                <Form
                  action={updateNickname}
                  schema={updateNicknameSchema}
                  inputs={[{ name: 'nickname', placeholder: 'Escribe tu nuevo apodo', required: true }]}
                  render={({ nickname }) => (
                    <>
                      {nickname}
                      <SubmitButton label="Guardar cambios" />
                    </>
                  )}
                />
              </FormWrapper>
            ),
          },
        },
        { label: 'Cerrar sesión', color: 'text-danger-high', onClick: handleLogout },
      ]}
    />
  );
};
