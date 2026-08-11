import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        ink: '#17212b',
        paper: '#f7f5ef',
        matcha: '#2f8f68',
        ume: '#cf4f6f',
        sora: '#2877b9'
      }
    }
  },
  plugins: []
} satisfies Config;
