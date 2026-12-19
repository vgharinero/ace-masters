'use client';

import { saveNotificationsToken, updateNickname } from '@actions/user/index';
import { updateNicknameSchema } from '@actions/user/schema';
import { SubmitButton } from '@components/button';
import { Typography } from '@components/typography';
import { APP_VERSION, BUILD_ID } from '@constants/version';
import { useLoading } from '@contexts/loading';
import { logout } from '@firebase/auth/client';
import { getNotificationsStatus, getNotificationsToken, type NotificationsStatus } from '@firebase/messaging/client';
import { DropdownMenu } from '@fragments/dropdown-menu';
import { Form, FormWrapper } from '@fragments/form';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export const ProfileMenu = () => {
  const { showLoading, hideLoading } = useLoading();
  const router = useRouter();

  const [notifications, setNotifications] = useState<NotificationsStatus>('unsupported');

  useEffect(() => {
    getNotificationsStatus().then(async (status) => {
      setNotifications(status);
      // FCM rotates tokens: refresh it on every visit once the user has said yes
      if (status !== 'granted') return;
      const token = await getNotificationsToken();
      if (token) await saveNotificationsToken({ token });
    });
  }, []);

  const handleNotifications = async () => {
    if (notifications === 'denied') {
      alert('Tienes las notificaciones bloqueadas. Actívalas en los ajustes del navegador para esta web.');
      return;
    }

    showLoading();
    const token = await getNotificationsToken().catch(() => undefined);
    if (token) await saveNotificationsToken({ token });
    setNotifications(await getNotificationsStatus());
    hideLoading();

    if (!token) alert('No hemos podido activar las notificaciones en este navegador.');
  };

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
        // Unsupported covers browsers without push and deployments without a VAPID key
        ...(notifications === 'default' || notifications === 'denied' ? [{ label: 'Activar notificaciones', onClick: handleNotifications }] : []),
        { label: 'Cerrar sesión', color: 'text-danger-high', onClick: handleLogout },
      ]}
      footer={
        <Typography variant="label" size="S" color="text-content-low">
          Versión {APP_VERSION} · {BUILD_ID}
        </Typography>
      }
    />
  );
};
