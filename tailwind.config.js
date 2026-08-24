/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        agri: {
          50: '#f2f9f3',
          500: '#1b873f',
          600: '#146c31',
          700: '#0f5224',
          900: '#083015',
        }
      }
    },
  },
  plugins: [],
}