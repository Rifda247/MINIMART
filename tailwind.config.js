/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        black: '#080808',
        'off-black': '#0f0f0f',
        surface: '#161616',
        orange: {
          DEFAULT: '#c47a2e',
          light: '#d4913f',
          dim: 'rgba(196,122,46,0.15)',
          glow: 'rgba(196,122,46,0.08)',
        },
        cream: '#f0ece4',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.19,1,0.22,1)',
        reveal: 'cubic-bezier(0.77,0,0.175,1)',
      },
    },
  },
  plugins: [],
}
