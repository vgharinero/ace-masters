'use client';

import { Message } from '@components/message';
import { Tag } from '@components/tag';
import { useUser } from '@contexts/user';
import { update } from '@firebase/firestore/client';
import { entries } from '@shared/object';

export const WallSection = () => {
  const { user } = useUser();

  if (!user?.messages) {
    return <div>No tienes ningún mensaje en tu muro todavía...</div>;
  }

  return (
    <div className="flex flex-col gap-layout-06">
      {entries(user.messages).map(([timestamp, messages]) => {
        const date = new Date(timestamp * 1000);
        const label = new Intl.DateTimeFormat(navigator.language, {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }).format(date);

        return (
          <div key={timestamp} className="flex flex-col gap-layout-02">
            <Tag label={label} />
            <div className="flex flex-col gap-layout-02">
              {messages.map((message, i) => (
                <Message key={message.content} {...message} reactionable onReaction={(emoji) => {
                  // TODO: improve logic
                  const updatedMessages = messages;
                  updatedMessages[i] = { ...message, reaction: emoji }
                  update('users', user.id, { messages: { ...user.messages, [timestamp]: updatedMessages }})
                }}/>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
