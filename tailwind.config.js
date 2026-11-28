/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#101C2C',
          deep: '#0B1420',
          light: '#1B2D45',
        },
        charcoal: {
          DEFAULT: '#17191D',
          muted: '#25282E',
        },
        ivory: {
          DEFAULT: '#F6F3EC',
          dark: '#EAE4D7',
          light: '#FAF8F4',
        },
        gold: {
          DEFAULT: '#B89A62',
          light: '#CEB482',
          dark: '#967A45',
        },
        slate: {
          secondary: '#858B95',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"Inter"', '"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        editorial:       '0 4px 24px -4px rgba(16,28,44,0.07), 0 1px 4px rgba(16,28,44,0.04)',
        'editorial-hover': '0 18px 48px -8px rgba(16,28,44,0.14), 0 4px 16px rgba(16,28,44,0.06)',
        'gold-glow':     '0 0 0 2px rgba(184,154,98,0.3), 0 8px 32px rgba(184,154,98,0.18)',
        'gold-glow-lg':  '0 0 0 3px rgba(184,154,98,0.25), 0 24px 56px rgba(16,28,44,0.22)',
        'navy-deep':     '0 20px 60px -10px rgba(16,28,44,0.4)',
      },
    },
  },
  plugins: [],
};
