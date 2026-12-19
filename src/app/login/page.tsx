import { Typography } from '@components/typography';
import { APP_NAME, DESCRIPTION, TAGLINE } from '@constants/texts';
import { getSharedSource } from '@shared/public';
import Image from 'next/image';
import { Suspense } from 'react';
import { LoginClient } from './login.client';

const PublicPage = () => {
  return (
    <main className="flex flex-col w-full h-full">
      <div className="relative flex-grow min-h-0">
        <Image src={getSharedSource('login.jpg')} fill sizes="100vw" className="object-cover object-[50%_62%]" alt="" priority />
      </div>
      <section className="flex flex-col gap-layout-06 px-layout-05 pt-layout-06 pb-layout-07-safe">
        <div className="flex flex-col gap-layout-03">
          {/* The illustration carries the ball, so the name goes as a plain label */}
          <p className="text-[13px] leading-4 font-[800] tracking-[0.22em] uppercase text-highlight-high">{APP_NAME}</p>
          <h1>
            <Typography variant="title" size="L">
              {TAGLINE}
            </Typography>
          </h1>
          <Typography variant="body" size="M" color="text-content-mid">
            {DESCRIPTION}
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
