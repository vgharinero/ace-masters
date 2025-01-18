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
        dropdown: '90',
        modal: '70',
        backdrop: '60',
      },
      boxShadow: {
        focus: '0 0 0 4px rgb(var(--tokens-color-highlight-high))',
      },
      animation: {
        'step-rotate': 'stepRotate 2s ease-in-out infinite',
      },
      keyframes: {
        stepRotate: {
          '0%': { transform: 'rotate(0deg)', 'transform-origin': 'center' },
          '50%': { transform: 'rotate(90deg)', 'transform-origin': 'center' },
          '100%': { transform: 'rotate(360deg)', 'transform-origin': 'center' },
        },
      },
    },
  },
  plugins: [fig2tw, tw_scrollbar],
} satisfies Config;
