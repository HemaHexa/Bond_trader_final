/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
    './public/assets/legacy/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#172033',
        muted: '#697386',
        line: '#e6e9ef',
        navy: '#17264b',
        teal: '#0d8f8a',
        cream: '#f6f7f9',
        green: '#dff5ee',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        heading: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
