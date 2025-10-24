/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        bmw: {
          blue: '#1C69D4',
          bg: '#0A0A0A',
          text: '#FFFFFF',
          silver: '#A9A9A9'
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
        oswald: ['Oswald', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 40px rgba(28,105,212,0.35)'
      },
      backgroundImage: {
        'gradient-silver': 'linear-gradient(90deg, #A9A9A9 0%, #FFFFFF 100%)'
      }
    },
    container: {
      center: true,
      padding: '1rem'
    }
  },
  plugins: []
}
