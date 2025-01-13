import type { Message } from '@firebase/firestore/dto';
import { MessageGroup } from '@fragments/message-group';
import { entries } from '@shared/object';
import { PublishMessageForm } from './profile.forms';

export const WallSection = ({ owner, viewer, messagesByDate }: { owner: string; viewer: string; messagesByDate: Optional<Record<number, Message[]>> }) => {
  const otherUserProfile = owner !== viewer;

  if (!messagesByDate) {
    return (
      <div>
        {otherUserProfile ? 'Aún no tiene' : 'No tienes'} ningún mensaje en {otherUserProfile ? 'su' : 'tu'} muro
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-layout-06">
      {entries(messagesByDate).map(([timestamp, messages]) => (
        <MessageGroup key={timestamp} viewer={viewer} timestamp={timestamp} messages={messages} />
      ))}
      {otherUserProfile && (
        <footer className="absolute inset-x-0 bottom-0 bg-background-base px-layout-04 py-layout-03 border-t-width-m border-low">
          <PublishMessageForm user={owner} />
        </footer>
      )}
    </div>
  );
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
