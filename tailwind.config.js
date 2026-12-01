/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0d2137',
          950: '#06111d',
          900: '#0a1a2c',
          800: '#12304f',
          700: '#1a3f66',
          600: '#2a5684',
        },
        gold: {
          DEFAULT: '#f2b01e',
          200: '#fbe2a4',
          300: '#f8cf63',
          500: '#f2b01e',
          600: '#d4930a',
        },
        cream: {
          DEFAULT: '#f7f3ea',
          50: '#fcfaf6',
          200: '#ede6d6',
          300: '#ddd3bd',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(242,176,30,.55), 0 10px 40px -8px rgba(242,176,30,.45)',
        card: '0 1px 0 rgba(255,255,255,.6) inset, 0 20px 50px -24px rgba(13,33,55,.35)',
      },
    },
  },
  plugins: [],
}
