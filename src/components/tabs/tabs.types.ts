export type TabProps = {
  label: string;
  href: string;
  active?: boolean;
};

export type TabGroupProps = {
  tabs: TabProps[];
};
