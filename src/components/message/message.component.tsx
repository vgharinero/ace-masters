import { Typography } from '@components/typography';
import { animated, useSpring } from '@react-spring/web';
import { useGesture } from '@use-gesture/react';
import { useEffect, useState } from 'react';
import type { MessageProps } from './message.types';
import { clsx } from 'clsx';

export const Message = ({ content, user, reaction }: MessageProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [props, api] = useSpring(() => ({ scale: 1 }));

  let pressTimer: Nullable<NodeJS.Timeout>;
  const bind = useGesture({
    onPointerDown: () => {
      api.start({ scale: 1.1 });
      pressTimer = setTimeout(() => {
        setIsOpen(true);
      }, 400);
    },
    onPointerUp: () => {
      if (pressTimer) {
        clearTimeout(pressTimer);
      }
      if (!isOpen) {
        api.start({ scale: 1 });
      }
    },
  });

  useEffect(() => {
    if (!isOpen) {
      api.start({ scale: 1 });
    }
  }, [api, isOpen]);

  return (
    <div onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <animated.div
        {...bind()}
        style={{ ...props }}
        className={clsx(
          'relative',
          'w-full',
          'px-layout-04',
          'py-layout-03',
          'bg-background-base',
          'rounded-m',
          'flex',
          'justify-between',
          'items-center',
          isOpen && 'z-50',
        )}
      >
        <div>
          <Typography variant="label" size="M" color="text-content-mid">
            {user}
          </Typography>
          <Typography variant="body" size="L">
            {content}
          </Typography>
        </div>
        <Typography>{reaction}</Typography>
      </animated.div>
      <div className={clsx('fixed', 'top-0', 'bottom-0', 'left-0', 'right-0', 'pointer-events-none', 'z-40', isOpen && 'backdrop-blur-sm')} />
    </div>
  );
};
