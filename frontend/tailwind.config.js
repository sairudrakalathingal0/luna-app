// tailwind.config.js
// Concepts: Tailwind CSS configuration, custom theme extension

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        luna: {
          50:  '#f5f0ff',
          100: '#ede5ff',
          200: '#d8c9ff',
          300: '#b99eff',
          400: '#9468ff',
          500: '#7c3aed',
          600: '#6d28d9',
          700: '#5b21b6',
          800: '#4c1d95',
          900: '#2e1065',
        },
        blush: {
          50:  '#fff0f5',
          100: '#ffe0eb',
          200: '#ffc2d4',
          300: '#ff91ae',
          400: '#ff6b9d',
          500: '#f43f87',
        },
      },
      fontFamily: {
        sans:    ['"DM Sans"', 'sans-serif'],
        display: ['"DM Serif Display"', 'serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.4s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
