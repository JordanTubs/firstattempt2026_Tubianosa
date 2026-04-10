/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,js}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1f3f99',
          blueDark: '#193582',
          blueSoft: '#dfe8ff',
          bg: '#f3f6fb',
          pending: '#f6c84c',
          approved: '#4f8dff',
          ready: '#33c46a',
          rejected: '#ff6b6b',
        },
      },
      boxShadow: {
        card: '0 10px 22px rgba(15, 23, 42, 0.10)',
      },
      borderRadius: {
        phone: '2rem',
      },
    },
  },
  plugins: [],
};
