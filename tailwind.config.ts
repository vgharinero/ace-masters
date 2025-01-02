import tw_scrollbar from 'tailwind-scrollbar';
import type { Config } from 'tailwindcss';
import fig2tw from './tailwind.fig2tw';

export default {
  content: [
    './src/contexts/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/fragments/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      zIndex: {
        loading: '100',
        modal: '90',
        'overlay-content': '70',
        overlay: '60',
      },
      boxShadow: {
        focus: '0 0 0 4px rgb(var(--tokens-color-highlight-high))',
      },
    },
  },
  plugins: [fig2tw, tw_scrollbar],
} satisfies Config;
