import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#FFFFFF',
        'bg-secondary': '#F7F6F3',
        'text-primary': '#121214',
        'text-muted': '#666666',
        'accent': '#7D84EF',
        'accent-hover': '#676EDD',
        'accent-coral': '#E2455F',
        'accent-coral-hover': '#CC334C',
        'line': '#DCDAD4',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'DM Serif Display', 'Georgia', 'serif'],
        handwritten: ['var(--font-handwritten)', 'Caveat', 'cursive'],
      },
      maxWidth: {
        'content': '1200px',
        'editorial': '1320px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '112': '28rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
};
export default config;
