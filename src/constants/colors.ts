import { Config } from 'tailwindcss';

export const colors = {
  content: {
    high: '#0C0A09',
    mid: '#57534e',
    low: '#a8a29e',
    oncolor: '#ffffff',
  },
  background: {
    high: '#0C0A09',
    mid: '#78716c',
    low: '#e7efee',
    base: '#ffffff',
    'base-50%': '#ffffff80',
    alt: '#ECECEA',
    overlay: 'rgba(0, 0, 0, 0.6)',
  },
  semantic: {
    primary: '#0C0A09',
    danger: '#d92626',
    success: '#00b277',
    warning: '#ccaa00',
  },
} satisfies Config['theme'];

type Color = {
  [K in keyof typeof colors]: `${K}-${keyof (typeof colors)[K] & string}`;
}[keyof typeof colors];

export type BackgroundColor = `bg-${Color}`;
export type TextColor = `text-${Color}`;
