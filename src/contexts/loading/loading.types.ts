import type { ReactNode } from 'react';

export type LoadingContextValue = {
  showLoading: (content?: ReactNode) => void;
  hideLoading: () => void;
};
