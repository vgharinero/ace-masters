'use client';

import { publishMessage } from '@actions/user';
import { publishMessageSchema } from '@actions/user/schema';
import { Button } from '@components/button';
import { Form } from '@fragments/form';

export const PublishMessageForm = ({ user, nickname }: { user: string; nickname: string }) => {
  const boundedPublishMessage = publishMessage.bind(null, user);

  return (
    <Form
      action={boundedPublishMessage}
      schema={publishMessageSchema}
      inputs={[{ name: 'content', placeholder: `Dile algo al ${nickname}`, required: true }]}
      render={({ content }) => (
        <div className="flex gap-layout-02">
          <div className="flex-grow">{content}</div>
          <Button icon="chevron_right" type="submit" />
        </div>
      )}
    />
  );
};
