import { LocalizedDate } from '@components/localized-date';
import { Message } from '@components/message/message.component';
import { Tag } from '@components/tag';
import { hash } from 'node:crypto';
import type { MessageGroupProps } from './message-group.types';

export const MessageGroup = ({ viewer, timestamp, messages, interactable }: MessageGroupProps) => {
  return (
    <div className="flex flex-col gap-layout-02">
      <Tag>
        <LocalizedDate timestamp={timestamp} format="DD MMMM YYYY" />
      </Tag>
      {messages.map((message) => (
        <Message
          key={hash('sha256', message.content + message.uid + String(timestamp))}
          own={viewer === message.uid}
          message={message}
          interactable={interactable}
          onReaction={() => {}}
        />
      ))}
    </div>
  );
};
