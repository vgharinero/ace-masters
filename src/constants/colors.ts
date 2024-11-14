import { figConfig } from '../../tailwind.fig2tw';

export type BackgroundColor = `bg-${keyof (typeof figConfig)['figma:fill-color']}` | 'bg-transparent';
export type TextColor = `text-${keyof (typeof figConfig)['figma:text-color']}` | 'text-transparent';
export type OutlineColor = `outline-${keyof (typeof figConfig)['figma:stroke-color']}` | 'outline-transparent';
