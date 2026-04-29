/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        cairo: ['Cairo', 'Tajawal', 'system-ui', 'sans-serif'],
      },
      colors: {
        pitch: {
          950: '#07111B',
          900: '#0B1622',
          850: '#0E1925',
          800: '#101C29',
          750: '#132232',
          700: '#182433',
          600: '#1E2C3C',
          500: '#2A3A4C',
        },
        brand: {
          DEFAULT: '#19C37D',
          hover: '#16A76C',
          pressed: '#11885A',
          soft: '#0F2B22',
        },
        live: '#FF5D5D',
        warning: '#F5B942',
        info: '#4DA3FF',
        ink: {
          primary: '#F4F7FB',
          secondary: '#B8C3CF',
          tertiary: '#7F8B99',
          disabled: '#5C6875',
        },
      },
      boxShadow: {
        card: '0 10px 30px rgba(0,0,0,0.24)',
        glow: '0 0 0 1px rgba(25,195,125,0.2), 0 0 24px rgba(25,195,125,0.08)',
        nav: '0 8px 30px rgba(0,0,0,0.28)',
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at 15% 15%, rgba(25,195,125,0.20), transparent 34%), radial-gradient(circle at 90% 20%, rgba(77,163,255,0.12), transparent 30%), linear-gradient(135deg, #0D1B2A, #07111B)',
        'pitch-lines':
          'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
