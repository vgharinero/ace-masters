import { Button } from '@components/button';

const GroupsPage = () => (
  <div>
    <Button variant="primary" disabled label="Label" width="hug" />
    <Button variant="primary" label="Label" width="fill" />
    <Button variant="primary" label="Label" width="w-[128px]" />
    <div className="w-screen h-1 bg-red-50" />
    <Button variant="secondary" disabled icon="caret_left" width="hug" />
    <Button variant="secondary" icon="caret_left" width="fill" />
    <Button variant="secondary" icon="caret_left" width="w-[128px]" />
    <div className="w-screen h-1 bg-red-50" />
    <Button variant="tertiary" disabled label="Label" chevron width="hug" />
    <Button variant="tertiary" label="Label" chevron width="fill" />
    <Button variant="tertiary" label="Label" chevron width="w-[128px]" />
    <div className="w-screen h-1 bg-red-50" />
    <Button variant="primary" disabled danger label="Label" chevron icon="caret_left" width="hug" />
    <Button variant="primary" danger label="Label" chevron icon="caret_left" width="hug" />
    <Button variant="secondary" danger label="Label" chevron icon="caret_left" width="fill" />
    <Button variant="tertiary" danger label="Label" chevron icon="caret_left" width="w-[128px]" />
  </div>
);

export default GroupsPage;
