import type { Dispatch, ReactNode, SetStateAction } from 'react';

export type Section = {
  label: string;
  content: ReactNode;
};

export type SectionSelectorProps = {
  sections: Section[];
  header?: 'tabs' | 'tags';
};

export type SectionSelectorHeaderProps = { 
  index: number; 
  setIndex: Dispatch<SetStateAction<number>>; 
  labels: string[] 
};
