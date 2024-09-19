/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        GothamBlod: ['Gotham-Blod'],
        GothamLight: ['Gotham-Light'],
      },
      colors: {
        'dark-gray': 'rgb(20, 20, 20)',
        'semi-transparent-gray': 'rgba(15, 15, 15, 0.61)',
      },
      keyframes: {
        loganim: {
          '0%': { transform: 'scale(1.2)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        }
      },
      animation: {
        loginAnim: 'loganim 0.3s ease-in-out',
      },
    },
  },
  plugins: [],
}