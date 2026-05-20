import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        olive: '#6B7C45',
        'olive-dark': '#4A5A2C',
        'olive-light': '#8FA05A',
        cream: '#FAF6EE',
        beige: '#EDE4D3',
        gold: '#C9A84C',
        'gold-light': '#E2C97E',
        maroon: '#7B2239',
        'maroon-light': '#A3334F',
        charcoal: '#2C2C2C',
        'soft-white': '#FDFBF7',
      },
      fontFamily: {
        heading: ['var(--font-playfair)', 'serif'],
        body: ['var(--font-poppins)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
