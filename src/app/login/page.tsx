import { Typography } from '@components/typography';
import { DESCRIPTION_SHORT } from '@constants/texts';
import { getSharedSource } from '@shared/public';
import Image from 'next/image';
import { Suspense } from 'react';
import { LoginClient } from './login.client';

const PublicPage = () => {
  return (
    <main className="flex flex-col w-full h-full">
      {/* The illustration carries the ball, so the name below goes without it */}
      <div className="relative flex-grow min-h-0">
        <Image src={getSharedSource('login.jpg')} fill sizes="100vw" className="object-cover object-[50%_62%]" alt="" priority />
      </div>
      <section className="flex flex-col gap-layout-06 px-layout-05 pt-layout-06 pb-layout-07">
        <div className="flex flex-col gap-layout-03">
          <h1>
            <Image src={getSharedSource('wordmark.svg')} width={435} height={56} className="w-[200px] h-auto" alt="Ace Masters" priority />
          </h1>
          <Typography variant="body" size="M" color="text-content-mid">
            {DESCRIPTION_SHORT}
          </Typography>
        </div>
        <Suspense>
          <LoginClient />
        </Suspense>
      </section>
    </main>
  );
};

export default PublicPage;
