'use client';

import { reactMessage } from '@actions/user';
import { Typography } from '@components/typography';
import { EMOJIS } from '@constants/texts';
import { WithModal } from '@fragments/modal';
import type { ReactElement } from 'react';

export const EmojiSelector = ({ messageId, children }: { messageId: string; children: ReactElement }) => (
  <WithModal
    portal={false}
    isBackdropVisible={false}
    position={['absolute-x-centered', 'top-[-40px]']}
    content={(hideModal) => (
      <div className="flex gap-layout-02 py-layout-02 px-layout-04 bg-background-base border-width-m border-low drop-shadow-lg rounded-l" onClick={hideModal}>
        {EMOJIS.map((emoji) => (
          <button key={emoji} onClick={async () => await reactMessage({ messageId, reaction: emoji })}>
            <Typography variant="title" size="M">
              {emoji}
            </Typography>
          </button>
        ))}
      </div>
    )}
  >
    {children}
  </WithModal>
);
