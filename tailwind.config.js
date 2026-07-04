/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    screens: {
      xs: '420px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      '3xl': '1920px', // ultra-wide
    },
    extend: {
      colors: {
        // Warm-black cinema palette — never pure #000, always a hint of blue-warmth.
        ink: {
          950: '#0A0A0C',
          900: '#131316',
          800: '#1C1C20',
          700: '#28282D',
          600: '#3A3A41',
        },
        marquee: {
          // Projector-bulb gold — the signature accent.
          DEFAULT: '#E7B24B',
          light: '#F4CE83',
          dark: '#B9862A',
        },
        curtain: {
          // Velvet-curtain red — reserved for live/urgent badges only.
          DEFAULT: '#C1443B',
          light: '#DE6156',
        },
        bone: {
          DEFAULT: '#F5F3EE',
          muted: '#B8B6B2',
          faint: '#77767A',
        },
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'marquee-glow':
          'radial-gradient(120% 120% at 50% 0%, rgba(231,178,75,0.16) 0%, rgba(10,10,12,0) 60%)',
        'hero-fade':
          'linear-gradient(180deg, rgba(10,10,12,0) 0%, rgba(10,10,12,0.55) 55%, rgba(10,10,12,1) 100%)',
        'hero-side':
          'linear-gradient(90deg, rgba(10,10,12,0.95) 0%, rgba(10,10,12,0.3) 45%, rgba(10,10,12,0) 75%)',
      },
      boxShadow: {
        card: '0 8px 24px -8px rgba(0,0,0,0.55)',
        'card-hover': '0 24px 48px -12px rgba(0,0,0,0.7)',
        glow: '0 0 0 1px rgba(231,178,75,0.4), 0 8px 32px -4px rgba(231,178,75,0.25)',
      },
      keyframes: {
        sweep: {
          '0%': { transform: 'translateX(-120%) skewX(-12deg)' },
          '100%': { transform: 'translateX(220%) skewX(-12deg)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '92%': { opacity: '1' },
          '93%': { opacity: '0.4' },
          '94%': { opacity: '1' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        sweep: 'sweep 1.1s ease-in-out',
        flicker: 'flicker 6s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both',
        shimmer: 'shimmer 1.6s linear infinite',
      },
      transitionTimingFunction: {
        cinematic: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
