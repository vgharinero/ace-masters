import type { BackgroundColor, TextColor } from '@constants/colors';
import { clsx } from 'clsx';
import type { PropsWithChildren } from 'react';
import type { ButtonTagProps, TagFeedback, TagProps } from './tag.types';

export const getFeedbackBackgroundColor = (feedback: TagFeedback): BackgroundColor =>
  (
    ({
      neutral: 'bg-background-low',
      highlight: 'bg-highlight-low',
      danger: 'bg-danger-low',
      success: 'bg-success-low',
      warning: 'bg-warning-low',
    }) satisfies Record<TagFeedback, BackgroundColor>
  )[feedback];

export const getFeedbackTextColor = (feedback: TagFeedback): TextColor =>
  (
    ({
      neutral: 'text-content-high',
      highlight: 'text-highlight-high',
      danger: 'text-danger-high',
      success: 'text-success-high',
      warning: 'text-warning-high',
    }) satisfies Record<TagFeedback, TextColor>
  )[feedback];

export const getBaseClasses = () => clsx('w-fit', 'min-w-fit', 'flex', 'gap-layout-01', 'items-center', 'rounded-s', 'px-layout-02', 'py-layout-01');

const ButtonTag = ({ children, selected, onSelected }: PropsWithChildren<ButtonTagProps>) => {
  const buttonClasses = clsx(
    getBaseClasses(),
    'selectable',
    selected ? ['text-content-on', 'bg-background-high', 'text-content-on'] : ['text-content-mid', 'bg-background-low'],
  );

  return (
    <button className={buttonClasses} onClick={() => onSelected?.()}>
      {children}
    </button>
  );
};

export const Tag = ({ children, ...props }: TagProps) => {
  if ('selected' in props) {
    return <ButtonTag {...props}>{children}</ButtonTag>;
  }

  const feedback = props.feedback ?? 'neutral';
  const classes = clsx(getFeedbackBackgroundColor(feedback), getFeedbackTextColor(feedback), getBaseClasses());
  return <div className={classes}>{children}</div>;
};
