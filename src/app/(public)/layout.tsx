import { Typography } from '@components/typography';
import { APP_NAME, COPYRIGHT } from '@constants/texts';
import { getSharedSource } from '@shared/public';
import Image from 'next/image';
import { Fragment, type PropsWithChildren } from 'react';

const PublicLayout = ({ children }: PropsWithChildren) => {
  const appNameParts = APP_NAME.split(' ');

  return (
    <div className="flex flex-col h-full w-full justify-center items-center px-8 py-6">
      <header className="w-full flex justify-between items-center">
        <Typography variant="title" size="M">
          {appNameParts.map((part, i) => (
            <Fragment key={`${part}-${i}`}>
              {part}
              <br />
            </Fragment>
          ))}
        </Typography>
        <Image src={getSharedSource('tennis.png')} width="0" height="0" sizes="100vw" className="w-[90px] h-auto" alt="tennis icon" priority />
      </header>
      <section className="w-full flex-1">{children}</section>
      <footer className="w-[240px] text-center">
        <Typography variant="body" size="S" color="text-content-mid">
          {COPYRIGHT}
        </Typography>
      </footer>
    </div>
  );
};

export default PublicLayout;
