import type { Message } from '@firebase/firestore/dto';

export type MessageGroupProps = {
  viewer: string;
  timestamp: number;
  messages?: Message[];
  interactable?: boolean;
};
