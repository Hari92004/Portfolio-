/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['selector', '.dark-mode'],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          deep: '#04151F',
          elevated: '#081D28',
        },
        surface: {
          card: '#0E202C',
          nested: '#071A25',
          highlight: '#152E3E',
        },
        gold: {
          light: '#FFF1C2',
          DEFAULT: '#E5B358',
          dark: '#B88226',
        },
        content: {
          primary: '#FFFFFF',
          secondary: '#8FA3AF',
          subdued: '#64748B',
        }
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        sans: ['Poppins', 'sans-serif'],
        condensed: ['"Roboto Condensed"', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        hand: ['"Patrick Hand"', 'cursive', 'sans-serif'],
      },
      animation: {
        'down-up': 'downUpFloat 3.2s ease-in-out infinite',
      },
      keyframes: {
        downUpFloat: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(1.2deg)' },
        }
      }
    },
  },
  plugins: [],
}

