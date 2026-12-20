import { Tab } from '@components/tab';
import { getSharedSource } from '@shared/public';
import Image from 'next/image';
import type { TabGroupProps } from './tab-group.types';

// On desktop the same bar stands on the left: white, low border, icon over label, with the logo on top
export const TabGroup = ({ tabs }: TabGroupProps) => {
  return (
    <nav
      className={
        'flex bg-background-base px-layout-04 border-t-width-m border-low pt-layout-03 pb-layout-03-safe ' +
        'lg:flex-col lg:items-center lg:gap-layout-07 lg:w-[96px] lg:h-full lg:px-0 lg:py-layout-06 lg:border-t-[0px] lg:border-r-width-m'
      }
    >
      {/* Fixed colours: icon.svg turns the crown white in dark mode for the browser tab */}
      <Image src={getSharedSource('logo.svg')} width={40} height={40} alt="" className="hidden lg:block" />
      {tabs.map((props) => (
        <Tab key={props.label} {...props} />
      ))}
    </nav>
  );
};
