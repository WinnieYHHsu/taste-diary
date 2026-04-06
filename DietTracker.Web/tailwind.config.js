/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        morandi: {
          green: '#9ebca6',
          sand: '#e8dcce',
          blue: '#98adc2',
          gray: '#caced6',
          dark: '#58696d',
          light: '#f5f7f6',
        }
      }
    },
  },
  plugins: [],
}
