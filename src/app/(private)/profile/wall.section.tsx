'use client';

import type { Messages } from '@firebase/firestore/dto';
import { keys } from '@shared/object';

export const WallSection = ({ owner, user, messages }: { owner: string; user: string; messages: Optional<Messages> }) => {
  const otherUserProfile = owner !== user;

  if (!messages) {
    return (
      <div>
        {otherUserProfile ? 'Aún no tiene' : 'No tienes'} ningún mensaje en {otherUserProfile ? 'su' : 'tu'} muro
      </div>
    );
  }

  return <div>Tienes {keys(messages).length} mensajes</div>;
  // <div className="flex flex-col gap-layout-06">
  //   {entries(user.messages).map(([timestamp, messages]) => {
  //     const date = new Date(timestamp * 1000);
  //     const label = new Intl.DateTimeFormat(navigator.language, {
  //       day: 'numeric',
  //       month: 'long',
  //       year: 'numeric',
  //     }).format(date);

  //     return (
  //       <div key={timestamp} className="flex flex-col gap-layout-02">
  //         <Tag label={label} />
  //         <div className="flex flex-col gap-layout-02">
  //           {messages.map((message, i) => (
  //             <Fragment key={message.content}>
  //               <Message
  //                 {...message}
  //                 reactionable
  //                 onReaction={(emoji) => {
  //                   // TODO: improve logic
  //                   const updatedMessages = messages;
  //                   updatedMessages[i] = { ...message, reaction: emoji };
  //                   update('users', user.id, { messages: { ...user.messages, [timestamp]: updatedMessages } });
  //                 }}
  //               />
  //               <div className="w-full h-layout-10 bg-red-500" />
  //               <div className="w-full h-layout-10 bg-red-500" />
  //               <div className="w-full h-layout-10 bg-red-500" />
  //               <div className="w-full h-layout-10 bg-red-500" />
  //             </Fragment>
  //           ))}
  //         </div>
  //       </div>
  //     );
  //   })}
  // </div>
};
