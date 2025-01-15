import { Header } from '@components/header';
import { getSharedSource } from '@shared/public';
import Image from 'next/image';
import { Suspense } from 'react';
import { LoginClient } from './login.client';

const PublicPage = () => {
  return (
    <main className="flex flex-col w-full h-full justify-between p-layout-04">
      <Header title="Te damos la bienvenida" />
      <section className="flex flex-col pb-layout-02 gap-layout-06">
        <Image src={getSharedSource('login.jpg')} width="0" height="0" sizes="100vw" className="w-full h-auto rounded-l" alt="tennis icon" priority />
        <Suspense>
          <LoginClient />
        </Suspense>
      </section>
    </main>
  );
};

export default PublicPage;
