'use client';

import { publishMessage } from '@actions/user';
import { publishMessageSchema } from '@actions/user/schema';
import { Button } from '@components/button';
import { Form } from '@fragments/form';

export const PublishMessageForm = ({ user }: { user: string }) => {
  const boundPublishMessage = publishMessage.bind(null, user);

  return (
    <Form
      action={boundPublishMessage}
      schema={publishMessageSchema}
      inputs={[{ name: 'content', placeholder: 'Dile algo al barqui', required: true }]}
      render={({ content }) => (
        <div className="flex gap-layout-02">
          <div className="flex-grow">{content}</div>
          <Button icon="chevron_right" type="submit" />
        </div>
      )}
    />
  );
};
