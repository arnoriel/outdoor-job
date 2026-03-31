/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['"Bebas Neue"', 'sans-serif'],
        'dm-serif': ['"DM Serif Display"', 'serif'],
        'body': ['Outfit', 'sans-serif'],
      },
      colors: {
        forest: {
          950: '#020705',
          900: '#080D0A',
          800: '#0F1A12',
          700: '#1B3B2A',
          600: '#2A5C40',
        },
        amber: {
          outdoor: '#E8A030',
          light: '#F5C060',
          dark: '#B07820',
        },
        sage: {
          400: '#7DC67E',
          300: '#A8D9A8',
          200: '#C8EAC8',
        },
        cream: '#F0EBE0',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      screens: {
        'xs': '475px',
      },
    },
  },
  plugins: [],
}