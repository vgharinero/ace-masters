import { LocalizedDate } from '@components/localized-date';
import { Message } from '@components/message/message.component';
import { Tag } from '@components/tag';
import type { MessageGroupProps } from './message-group.types';

export const MessageGroup = ({ viewer, timestamp, messages, interactable }: MessageGroupProps) => {
  if (!messages) return null;

  return (
    <div className="flex flex-col gap-layout-02">
      <Tag>
        <LocalizedDate timestamp={timestamp} format="DD MMMM YYYY" />
      </Tag>
      {messages.map((message) => (
        <Message key={message.id} own={viewer === message.uid} message={message} interactable={interactable} />
      ))}
    </div>
  );
};
