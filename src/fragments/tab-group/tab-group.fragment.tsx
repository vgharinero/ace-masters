import { Tab } from '@components/tab';
import type { TabGroupProps } from './tab-group.types';

export const TabGroup = ({ tabs }: TabGroupProps) => {
  return (
    <nav className="flex bg-background-base px-layout-04 border-t-width-m border-low py-layout-03">
      {tabs.map((props) => (
        <Tab key={props.label} {...props} />
      ))}
    </nav>
  );
};
