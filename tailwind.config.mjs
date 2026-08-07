/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0A1930',
          900: '#0D1F3C',
          800: '#14284A',
          700: '#1B3560',
          600: '#24447A',
          500: '#2F5590',
        },
        ink: '#10182B',
        muted: '#5B6472',
        line: '#E4E7EC',
        paper: '#FFFFFF',
        gold: {
          DEFAULT: '#AD8A4E',
          light: '#C7A868',
          dark: '#8C6E38',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        content: '72rem',
      },
      letterSpacing: {
        widest2: '.28em',
      },
    },
  },
  plugins: [],
};
