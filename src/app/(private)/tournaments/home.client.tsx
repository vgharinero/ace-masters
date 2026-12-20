'use client';

import { Typography } from '@components/typography';
import { PATHS } from '@constants/paths';
import { useLoading } from '@contexts/loading';
import { DropdownMenu } from '@fragments/dropdown-menu';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useTransition } from 'react';

export const ScrollHandler = ({ targetIds }: { targetIds: string[] }) => {
  useEffect(() => {
    for (let i = 0; i < targetIds.length; i++) {
      // Automatically scroll when component mounts or trigger changes if trigger is set
      const element = document.getElementById(targetIds[i]);
      if (element) {
        element.scrollIntoView();
        break;
      }
    }
  }, [targetIds]);

  return null; // No UI needed
};

// Same breakpoint as Tailwind's lg, where the list and a tournament fit side by side
const DESKTOP = '(min-width: 1024px)';

/** On desktop, replaces the bare list with it plus a tournament open beside it. */
export const OpenOnDesktop = ({ href }: { href: string }) => {
  const router = useRouter();

  useEffect(() => {
    const media = window.matchMedia(DESKTOP);
    const open = () => media.matches && router.replace(href);
    open();
    media.addEventListener('change', open);
    return () => media.removeEventListener('change', open);
  }, [href, router]);

  return null;
};

export const SeasonSelector = ({ season, seasons }: { season: number; seasons: number[] }) => {
  const router = useRouter();
  const { showLoading, hideLoading } = useLoading();
  const [isPending, startTransition] = useTransition();
  const navigating = useRef(false);

  // Only the query string changes, so Link's pathname-based loading reset does not apply here
  useEffect(() => {
    if (isPending) {
      navigating.current = true;
      showLoading();
    } else if (navigating.current) {
      navigating.current = false;
      hideLoading();
    }
  }, [isPending, showLoading, hideLoading]);

  const label = (
    <Typography variant="title" size="S">
      {season}
    </Typography>
  );

  if (seasons.length < 2) return label;

  return (
    <DropdownMenu
      width="w-[120px]"
      trigger={<button type="button">{label}</button>}
      items={seasons
        .filter((other) => other !== season)
        .map((other) => ({
          label: String(other),
          onClick: () => startTransition(() => router.push(`${PATHS.TOURNAMENTS}?year=${other}`)),
        }))}
    />
  );
};
