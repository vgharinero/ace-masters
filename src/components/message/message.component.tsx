import { Typography } from '@components/typography';
import { select } from '@firebase/firestore/server';
import { clsx } from 'clsx';
import { EmojiSelector } from './message.emoji';
import type { MessageProps } from './message.types';

export const Message = async ({ message: { id, uid, content, reaction }, own, interactable }: MessageProps) => {
  const user = await select('users', uid, ['nickname']);
  const renderedMessage = (
    <div
      className={clsx(
        'flex',
        'justify-between',
        'gap-layout-04',
        'w-[280px]',
        'max-w-full',
        'px-layout-04',
        'py-layout-03',
        'rounded-m',
        'items-center',
        'border-width-m',
        'bg-background-base',
        own ? 'bg-highlight-low' : 'bg-background-base',
        own ? 'border-highlight-high' : 'border-low',
        own && 'self-end',
      )}
    >
      <span>
        <Typography variant="label" size="M" color="text-content-mid">
          {user?.nickname}
        </Typography>
        <Typography variant="body" size="L">
          {content}
        </Typography>
      </span>
      <div className="flex justify-center items-center w-layout-06">
        <Typography variant="title" size="M">
          {reaction}
        </Typography>
      </div>
    </div>
  );

  return <div className="relative">{interactable ? <EmojiSelector messageId={id}>{renderedMessage}</EmojiSelector> : renderedMessage}</div>;
};
