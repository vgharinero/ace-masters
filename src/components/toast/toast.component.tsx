import { Typography } from '@components/typography';
import type { BackgroundColor } from '@constants/colors';
import { clsx } from 'clsx';
import type { ToastFeedback, ToastProps } from './toast.types';

const getToastBackgroundColor = (feedback: ToastFeedback): BackgroundColor =>
  (
    ({
      neutral: 'bg-background-high',
      highlight: 'bg-highlight-high',
      danger: 'bg-danger-high',
      success: 'bg-success-high',
      warning: 'bg-warning-high',
    }) satisfies Record<ToastFeedback, BackgroundColor>
  )[feedback];

/** Short message over a solid feedback color, with an optional action on the right ("DS Toast" in Figma). */
export const Toast = ({ message, feedback = 'neutral', action }: ToastProps) => (
  <div
    role="status"
    className={clsx('w-full', 'flex', 'items-center', 'justify-between', 'gap-layout-04', 'px-layout-04', 'py-layout-03', getToastBackgroundColor(feedback))}
  >
    <Typography variant="body" size="M" color="text-content-on">
      {message}
    </Typography>
    {action && (
      <button type="button" className="shrink-0" onClick={action.onClick}>
        <Typography variant="label" size="M" color="text-content-on">
          {action.label}
        </Typography>
      </button>
    )}
  </div>
);
