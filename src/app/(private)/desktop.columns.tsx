import { clsx } from 'clsx';
import type { PropsWithChildren, ReactNode } from 'react';

/** On desktop, keeps a page in a centred column with its own padding. On a phone it changes nothing. */
export const CenteredColumn = ({ children }: PropsWithChildren) => (
  <div className="h-full lg:relative lg:max-w-[800px] lg:mx-auto lg:px-layout-08 lg:pt-layout-08">{children}</div>
);

/**
 * A list with the selected item beside it. On a phone only one shows at a time: the list, or the
 * item once one is open. On desktop the list sits on the white of the side bar and the cards, and the
 * item on the grey page, past a low border and a faint shadow.
 */
export const ListDetail = ({ list, children }: { list: ReactNode; children?: ReactNode }) => (
  <div className="flex h-full">
    <aside
      className={clsx(
        'h-full w-full',
        'lg:w-[clamp(400px,34vw,520px)] lg:shrink-0 lg:px-layout-08 lg:pt-layout-08 lg:bg-background-base lg:border-r-width-m lg:border-low',
        children ? 'hidden lg:block' : 'block',
      )}
    >
      {list}
    </aside>
    <div
      className={clsx(
        'relative h-full flex-1 min-w-0',
        "lg:before:content-[''] lg:before:absolute lg:before:inset-y-0 lg:before:left-0 lg:before:w-layout-03 lg:before:pointer-events-none",
        'lg:before:bg-gradient-to-r lg:before:from-[rgb(0_0_0/0.05)] lg:before:to-transparent',
        !children && 'hidden lg:block',
      )}
    >
      {children && <CenteredColumn>{children}</CenteredColumn>}
    </div>
  </div>
);
