import type { TagFeedback } from '@components/tag';

export type ToastFeedback = TagFeedback;

export type ToastProps = {
  message: string;
  feedback?: ToastFeedback;
  action?: { label: string; onClick: () => void };
};
