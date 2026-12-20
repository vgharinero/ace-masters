import { Typography } from '@components/typography';
import { APP_NAME, DESCRIPTION, TAGLINE } from '@constants/texts';
import { getSharedSource } from '@shared/public';
import Image from 'next/image';
import { Suspense } from 'react';
import { LoginClient } from './login.client';

const PublicPage = () => {
  return (
    <main className="flex flex-col w-full h-full lg:flex-row">
      {/* On desktop the illustration keeps its 3:4 ratio, at most half the screen, and is never stretched */}
      <div className="relative flex-grow min-h-0 lg:flex-grow-0 lg:shrink-0 lg:w-[min(75vh,50vw)] lg:h-full">
        <Image src={getSharedSource('login.jpg')} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_62%]" alt="" priority />
      </div>
      <section className="flex flex-col gap-layout-06 px-layout-05 pt-layout-06 pb-layout-07-safe lg:flex-1 lg:justify-center lg:max-w-[480px] lg:mx-auto lg:px-layout-08 lg:py-0">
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
