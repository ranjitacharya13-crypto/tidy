/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#081713',
          900: '#0c231d',
          800: '#123329',
          700: '#1b4638',
          600: '#2a5a49',
        },
        brand: {
          50: '#eafaf3',
          100: '#d0f4e4',
          200: '#a3e8cc',
          300: '#6dd6ae',
          400: '#34bd8c',
          500: '#16a373',
          600: '#0c845d',
          700: '#0b6a4d',
          800: '#0c543f',
          900: '#0b4535',
        },
        cream: '#fbf7f0',
        sand: '#f2eadc',
        coral: '#ff6b4a',
        clay: '#c96f4a',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'Segoe UI', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -18px rgba(8, 23, 19, 0.35)',
        card: '0 1px 2px rgba(8, 23, 19, 0.06), 0 12px 30px -18px rgba(8, 23, 19, 0.25)',
        lift: '0 18px 45px -20px rgba(8, 23, 19, 0.45)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-500px 0' },
          '100%': { backgroundPosition: '500px 0' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
};
