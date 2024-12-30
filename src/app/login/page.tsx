import { Header } from '@components/header';
import { getSharedSource } from '@shared/public';
import Image from 'next/image';
import { LoginClient } from './login.client';

const PublicPage = () => {
  return (
    <div className="flex flex-col w-full h-full justify-between">
      <Header>Te damos la bienvenida</Header>
      <section className="flex flex-col p-layout-04 pb-layout-06 gap-layout-06">
        <Image src={getSharedSource('login.jpg')} width="0" height="0" sizes="100vw" className="w-full h-auto rounded-l " alt="tennis icon" priority />
        <LoginClient />
      </section>
    </div>
  );
};

export default PublicPage;
