'use client';

import { animated, useSpring } from '@react-spring/web';
import { useDrag } from '@use-gesture/react';
import { clsx } from 'clsx';
import { cloneElement, useEffect, useRef, useState, type ReactElement } from 'react';
import type { SlidesProps } from './slides.types';

export const Slides = ({ slides, onIndexChange, parentIndex, onClick, clearfix }: SlidesProps) => {
  const [index, setIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const indexRef = useRef(index);
  const containerRef = useRef<HTMLDivElement>(null);
  const slideMargin = 40;

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const handleIndexChange = (index: number) => {
    setIndex(index);
    onIndexChange?.(index);
    indexRef.current = index;
  };

  useEffect(() => {
    if (parentIndex && index !== parentIndex) {
      handleDotClick(parentIndex);
    }
  }, [parentIndex]);

  const [style, api] = useSpring(() => ({
    left: 0,
    config: { tension: 250, friction: 30 },
  }));

  const bind = useDrag(
    ({ active, movement: [mx], direction: [dx], cancel, event }) => {
      event.preventDefault();
      if (!active) {
        if (Math.abs(mx) > containerWidth / 4) {
          const newIndex = Math.max(0, Math.min(indexRef.current + (dx > 0 ? -1 : 1), slides.length - 1));
          api.start({ left: -newIndex * (containerWidth + slideMargin) });
          handleIndexChange(newIndex);
        } else {
          api.start({ left: -indexRef.current * (containerWidth + slideMargin) });
        }
      } else {
        api.start({ left: mx - indexRef.current * (containerWidth + slideMargin), immediate: true });
      }

      if (cancel && Math.abs(mx) > containerWidth / 2) {
        cancel();
      }
    },
    { axis: 'x' },
  );

  const handleDotClick = (i: number) => {
    handleIndexChange(i);
    api.start({ left: -i * (containerWidth + slideMargin) });
  };

  return (
    <div className={clsx('w-full', 'h-full', 'max-h-full', 'max-w-full', clearfix ? 'clearfix' : 'overflow-hidden')} ref={containerRef}>
      <animated.div {...bind()} className="flex h-full touch-pan-y gap-layout-08 relative" style={style}>
        {slides.map((slide, i) => (
          <div key={i} className="flex-shrink-0 basis-full flex">
            {cloneElement(slide as ReactElement<{ onClick?: () => void }>, { onClick })}
          </div>
        ))}
      </animated.div>
      <div className="absolute bottom-layout-03 absolute-x-centered flex gap-layout-02">
        {slides.map((_, i) => (
          <span
            key={i}
            className={clsx('w-layout-02', 'h-layout-02', 'rounded-full', 'bg-background-mid', 'cursor-pointer', i === index && 'bg-highlight-high')}
            onClick={() => handleDotClick(i)}
          />
        ))}
      </div>
    </div>
  );
};
