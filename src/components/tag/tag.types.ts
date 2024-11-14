export type TagFeedback = 'neutral' | 'highlight' | 'danger' | 'success' | 'warning';

export type BaseTagProps = {
  label: string;
  feedback?: TagFeedback;
};

export type TagProps = ({ selectable?: never } & BaseTagProps) | ({ selectable: true; feedback: never } & BaseTagProps);
