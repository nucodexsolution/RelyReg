/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#142D45',
          dark: '#0E2032',
          light: '#1E3F5E',
        },
        brand: {
          blue: '#176B9B',
          teal: '#16A6A0',
          light: '#F5F8FA',
          darkText: '#1C2D3D',
          muted: '#687787',
        },
      },
      fontFamily: {
        heading: ['Manrope', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 4px 20px -2px rgba(20, 45, 69, 0.06)',
        card: '0 10px 30px -5px rgba(20, 45, 69, 0.08)',
        elevated: '0 20px 40px -10px rgba(20, 45, 69, 0.14)',
      },
    },
  },
  plugins: [],
};
