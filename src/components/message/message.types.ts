import type { Messages } from '@firebase/firestore/dto';

export type MessageProps = {
  reactionable?: boolean;
  onReaction: (reaction: string) => void;
} & Messages[number];
