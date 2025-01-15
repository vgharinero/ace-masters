import type { PropsWithChildren } from 'react';

export type TagFeedback = 'neutral' | 'highlight' | 'danger' | 'success' | 'warning';

export type BaseTagProps = PropsWithChildren<{
  feedback?: TagFeedback;
}>;

export type ButtonTagProps = { selected: boolean; onSelected: () => void };

export type TagProps = PropsWithChildren<{ feedback?: TagFeedback } | ButtonTagProps>;
