/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        app: {
          deep: '#0A0A1A',
          surface: '#0F0F25',
          panel: '#12122A',
          card: '#18183A',
          border: '#1E1E3A',
          blue: '#4A90D9',
          coral: '#E94560',
          green: '#27AE60',
          amber: '#F39C12',
        },
      },
    },
  },
  plugins: [],
}
