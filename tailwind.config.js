import forms from '@tailwindcss/forms'
import typography from '@tailwindcss/typography'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
          950: '#450a0a',
        },
        red: {
          DEFAULT: '#dc2626',
          light: '#ef4444',
          dark: '#991b1b',
          bright: '#ff0000',
        },
        black: {
          DEFAULT: '#000000',
          light: '#1a1a1a',
          medium: '#0a0a0a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'gradient': 'gradient 15s ease infinite',
        'float': 'float 20s infinite linear',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 1.5s ease-in-out',
        'music-wave': 'musicWave 1s infinite alternate',
        'pulse-red': 'pulseRed 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in-up': 'fadeInUp 1s ease-out',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        float: {
          '0%': { transform: 'translateY(100vh) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(-100vh) rotate(360deg)', opacity: '0' },
        },
        glow: {
          'from': { filter: 'drop-shadow(0 0 5px rgba(220, 38, 38, 0.5))' },
          'to': { filter: 'drop-shadow(0 0 15px rgba(220, 38, 38, 0.8))' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%) translateY(-100%) rotate(-45deg)' },
          '100%': { transform: 'translateX(100%) translateY(100%) rotate(-45deg)' },
        },
        musicWave: {
          '0%': { transform: 'scaleY(0.3)' },
          '100%': { transform: 'scaleY(1)' },
        },
        pulseRed: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.5' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      backgroundImage: {
        'gradient-red': 'linear-gradient(45deg, #dc2626, #ef4444, #991b1b)',
        'gradient-dark': 'linear-gradient(45deg, #000000, #1a1a1a, #0a0a0a)',
        'gradient-animated': 'linear-gradient(45deg, #000000, #1a1a1a, #dc2626)',
      }
    },
  },
  plugins: [forms, typography],
}
