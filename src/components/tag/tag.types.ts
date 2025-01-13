import type { PropsWithChildren } from 'react';

export type TagFeedback = 'neutral' | 'highlight' | 'danger' | 'success' | 'warning';

export type BaseTagProps = PropsWithChildren<{
  feedback?: TagFeedback;
}>;

export type TagProps = ({ selectable?: never } & BaseTagProps) | ({ selectable: true; feedback: never } & BaseTagProps);
