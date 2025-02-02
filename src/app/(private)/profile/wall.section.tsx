import { Typography } from '@components/typography';
import { getLast } from '@firebase/firestore/server';
import { MessageGroup } from '@fragments/message-group';
import { entries } from '@shared/object';
import { PublishMessageForm } from './profile.forms';

export const WallSection = async ({ owner, nickname, viewer }: { owner: string; nickname: string; viewer: string }) => {
  const otherUserProfile = owner !== viewer;
  const messages = await getLast(`users/${owner}/messages`, 'timestamp', 10);
  const messagesByDate = Object.groupBy(messages, (t) => t.timestamp);

  return (
    <div className="flex flex-col gap-layout-06 mb-[95px]">
      {messages.length === 0 || !messagesByDate ? (
        <Typography>
          {otherUserProfile ? 'Aún no tiene' : 'No tienes'} ningún mensaje en {otherUserProfile ? 'su' : 'tu'} muro
        </Typography>
      ) : (
        entries(messagesByDate)
          .sort(([timestampA], [timestampB]) => timestampB - timestampA)
          .map(([timestamp, messages]) => (
            <MessageGroup key={timestamp} viewer={viewer} timestamp={timestamp} messages={messages} interactable={!otherUserProfile} />
          ))
      )}
      {otherUserProfile && (
        <footer className="absolute inset-x-0 bottom-0 bg-background-base px-layout-04 py-layout-03 border-t-width-m border-low">
          <PublishMessageForm user={owner} nickname={nickname} />
        </footer>
      )}
    </div>
  );
};
