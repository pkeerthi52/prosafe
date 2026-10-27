/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          500: '#024cc7',
          600: '#003e84',
          700: '#002f65',
          800: '#002047',
          900: '#00132b',
        },
        brand: {
          blue: '#024cc7',
          dark: '#0a192f',
          accent: '#00c0f3',
          light: '#f8fafc',
          navy: '#003366',
          green: '#10b981'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

