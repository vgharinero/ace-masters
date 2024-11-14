import type { ReactNode } from 'react';

export type Section = {
  label: string;
  content: ReactNode;
};

export type SectionSelectorProps = {
  sections: Section[];
};
