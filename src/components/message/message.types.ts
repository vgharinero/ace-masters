import type { Message } from '@firebase/firestore/types';

export type MessageProps = {
  reactionable?: boolean;
  onReaction: (reaction: string) => void;
} & Message;
