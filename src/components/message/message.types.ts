import type { Message } from '@firebase/firestore/dto';

export type MessageProps = {
  message: Message;
  own?: boolean;
  interactable?: boolean;
  onReaction: (reaction: string) => void;
};
