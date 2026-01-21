/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    // ВАЖНО: Мы выносим screens за пределы extend, если хотим 
    // ПОЛНОСТЬЮ контролировать порядок брейкпоинтов.
    screens: {
      'xs': '390px',     // Самый маленький
      'sm': '640px',     // Стандарт Tailwind
      'md': '768px',     // Стандарт Tailwind
      'lg': '1024px',    // Стандарт Tailwind
      'xl': '1280px',    // Стандарт Tailwind
      '2xl': '1536px',
    },
    extend: {
      container: {
        center: true,
        padding: "1rem",
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        'primary': '0px 0px 23px 0px #9494942B',
      }
    },
  },
  plugins: [],
};