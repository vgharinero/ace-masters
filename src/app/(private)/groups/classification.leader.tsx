'use client';

import { setLeaderMessage } from '@actions/group';
import { leaderMessageSchema } from '@actions/group/schema';
import { Form } from '@fragments/form';

/** The leader writes to the rest of the group right below their name. Enter saves it, an empty text removes it. */
export const LeaderMessageForm = ({ groupId, message }: { groupId: string; message?: string }) => (
  // The row is a link to the profile: typing here must not navigate
  <div onClick={(event) => event.stopPropagation()}>
    <Form
      // Remount when the message changes, so the form resets to the saved text
      key={message}
      action={setLeaderMessage.bind(null, groupId)}
      schema={leaderMessageSchema}
      defaultValues={{ content: message ?? '' }}
      inputs={[{ name: 'content', placeholder: 'Escribe algo a tus colegas' }]}
      render={({ content }) => content}
    />
  </div>
);
