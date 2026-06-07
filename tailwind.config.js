/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,svelte}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FFF5EB',
          100: '#FFE8D6',
          200: '#FFD4B8',
          300: '#FFBC95',
          400: '#FF9F69',
          500: '#FF8A4A',
          600: '#F97316',
          700: '#EA580C',
          800: '#C2410C',
          900: '#9A3412',
        },
        cream: {
          50: '#FFFBF5',
          100: '#FFF8F0',
          200: '#FFF0E0',
        },
        sakura: {
          300: '#FFD1DC',
          400: '#FFB6C1',
          500: '#FF8FA3',
        },
        mint: {
          300: '#B8E8DB',
          400: '#98D8C8',
          500: '#74C69D',
        },
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '20px',
        '4xl': '24px',
      },
      fontFamily: {
        cute: ['"Quicksand"', '"Noto Sans SC"', 'sans-serif'],
      },
      animation: {
        'bounce-slight': 'bounce-slight 0.5s ease-in-out',
        'pop-in': 'pop-in 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-up': 'slide-up 0.4s ease-out',
        'heart-beat': 'heart-beat 0.6s ease-in-out',
      },
      keyframes: {
        'bounce-slight': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        'pop-in': {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'heart-beat': {
          '0%, 100%': { transform: 'scale(1)' },
          '25%': { transform: 'scale(1.3)' },
          '50%': { transform: 'scale(1)' },
          '75%': { transform: 'scale(1.2)' },
        },
      },
    },
  },
  plugins: [],
}
