/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Space Grotesk', 'sans-serif'] }, colors: { ink: '#09090f', panel: '#11111b', violet: '#9b87f5' }, boxShadow: { glow: '0 0 70px rgba(139, 92, 246, .18)' } } },
  plugins: [],
}
