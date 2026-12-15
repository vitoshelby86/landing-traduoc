import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      colors: {
        td: {
          bg: '#fbfaf3',
          bg2: '#eef5e2',
          text: '#15251a',
          text2: '#4b5b4d',
          leaf: '#3f8c33',
          'leaf-d': '#2c6e2a',
          fresh: '#7cbd3d',
          lime: '#cfe88a',
          sprout: '#a9d45a',
          deep: '#1e4d22',
          deep2: '#173e1b',
          gold: '#d6b86a',
          star: '#f2b632',
        },
        fest: {
          silk: '#FFFDF9',
          champagne: '#FAF4E8',
          jade: '#F2F7F3',
          emerald: '#156846',
          'emerald-d': '#0E4D33',
          crimson: '#B82925',
          'crimson-d': '#961E1B',
          gold: '#C89A3E',
          'gold-l': '#E5CFA0',
          ink: '#1F2A24',
          muted: '#57645C',
        },
      },
      boxShadow: {
        editorial: '0 1px 0 rgba(21,37,26,.12), 0 24px 50px -34px rgba(21,37,26,.45)',
        'editorial-hover': '0 1px 0 rgba(21,37,26,.12), 0 34px 60px -30px rgba(21,37,26,.5)',
        festive: '0 18px 42px -26px rgba(184,41,37,.22), 0 2px 6px -2px rgba(200,154,62,.18)',
      },
    },
  },
  plugins: [],
};

export default config;
