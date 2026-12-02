/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sheet: '#0E0E12',
        teal: '#00E5C0',
        pink: '#FF48B0',
        violet: '#4B3BFF',
        paper: '#F2F2F2',
      },
      fontFamily: {
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        mono: ['"Martian Mono"', 'ui-monospace', 'monospace'],
      },
      screens: {
        xs: '450px',
      },
    },
  },
  plugins: [],
};
