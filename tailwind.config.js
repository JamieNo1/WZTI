/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canyon: {
          ink: '#080A14',
          panel: '#111728',
          line: '#27314F',
          gold: '#F8C96A',
          cyan: '#43E3FF',
          pink: '#FF5DAA',
        },
      },
      boxShadow: {
        glow: '0 0 32px rgba(67, 227, 255, 0.22)',
      },
    },
  },
  plugins: [],
};
