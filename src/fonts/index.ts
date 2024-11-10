import localFont from 'next/font/local';

export const geistSans = localFont({
  src: './sources/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});

export const geistMono = localFont({
  src: './sources/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});
