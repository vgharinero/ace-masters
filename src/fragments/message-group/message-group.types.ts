import type { Message } from '@firebase/firestore/dto';

export type MessageGroupProps = {
  viewer: string;
  timestamp: number;
  interactable?: boolean;
  messages: Message[];
};
