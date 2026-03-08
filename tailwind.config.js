/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Darker Grotesque', 'sans-serif'],
        title: ['Black Mango', 'serif'],
      },
      fontSize: {
        xs: '0.75rem',    // 12px
        sm: '0.875rem',   // 14px
        base: '1rem',     // 16px
        lg: '1.125rem',   // 18px
        xl: '1.25rem',    // 20px
        '2xl': '1.5rem',  // 24px
        '3xl': '1.875rem',// 30px
        '4xl': '2.25rem', // 36px
        '5xl': '3rem',    // 48px
        '6xl': '3.75rem', // 60px
      },
      colors: {
        brand: {
          light: '#7CCEDB',    // Original light blue
          medium: '#3DABC2',   // Original medium blue
          dark: '#1F87A3',     // Original dark blue
          darker: '#055E77',   // Original darker blue
        },
        coral: {
          50: '#FFF5F2',
          100: '#FFE6E0',
          200: '#FFD1C6',
          300: '#FFB3A1',
          400: '#FF8E73',
          500: '#FF6B47',    // Primary coral
          600: '#E54D2E',
          700: '#CC3D1F',
          800: '#A62F15',
          900: '#7A220E',
        },
        sand: {
          50: '#FDFCFB',
          100: '#F7F3EE',
          200: '#EBE3D7',
          300: '#DFD1BE',
          400: '#CEBA9F',    // Light sand
          500: '#BEA483',    // Medium sand
          600: '#A68B67',    // Dark sand
          700: '#8C7252',
          800: '#6F5A41',
          900: '#524230',
        },
        teal: {
          50: '#F0FDFC',
          100: '#CCFBF7',
          200: '#99F6F0',
          300: '#5CEAE2',
          400: '#2DD4CC',
          500: '#14B8B1',    // Primary teal
          600: '#0E8C87',
          700: '#0B6D6A',
          800: '#085654',
          900: '#053F3E',
        }
      },
    },
  },
  plugins: [],
};