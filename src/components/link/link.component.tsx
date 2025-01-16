'use client';

import { useLoading } from '@contexts/loading';
import { clsx } from 'clsx';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type MouseEventHandler } from 'react';
import type { LinkProps } from './link.types';

export const Link = ({ href, highlight, className, children, ...props }: LinkProps) => {
  const { showLoading, hideLoading } = useLoading();
  const router = useRouter();
  const pathname = usePathname();

  const active = pathname.includes(href);

  useEffect(() => {
    router.prefetch(href);
  }, [href]);

  useEffect(() => {
    hideLoading();
  }, [pathname]);

  const handleNavigate: MouseEventHandler<HTMLDivElement> = async (event) => {
    event.preventDefault();
    if (pathname === href) return;
    showLoading();
    router.push(href);
  };

  return (
    <div
      className={clsx(className, highlight && (active ? 'text-highlight-high' : 'text-content-mid'))}
      onDragCapture={(e) => console.log(e)}
      onClick={handleNavigate}
      {...props}
    >
      {children}
    </div>
  );
};
