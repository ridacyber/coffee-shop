/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f6f9f6',
          100: '#e8f0e8',
          200: '#d1e1d1',
          300: '#b8d1b8',
          400: '#99bb99',
          500: '#7fa87f',
          600: '#6b9070',
          700: '#5a785a',
          800: '#4a624a',
          900: '#3d503d',
        },
        espresso: {
          50: '#f8f7f6',
          100: '#e8e5e0',
          200: '#d1ccc5',
          300: '#b8b0a8',
          400: '#9e9489',
          500: '#8b7f73',
          600: '#7a6e63',
          700: '#6a5c53',
          800: '#5a4a43',
          900: '#3d3530',
        },
        cream: {
          50: '#fffaf5',
          100: '#fef6ed',
          200: '#fde8d6',
          300: '#fcdab8',
          400: '#fac899',
          500: '#f5b870',
          600: '#eda653',
          700: '#e09540',
          800: '#c17f33',
          900: '#a16820',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(127, 168, 127, 0.5)' },
          '50%': { boxShadow: '0 0 30px rgba(127, 168, 127, 0.8)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-in',
        'slide-up': 'slide-up 0.5s ease-out',
        'glow': 'glow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
