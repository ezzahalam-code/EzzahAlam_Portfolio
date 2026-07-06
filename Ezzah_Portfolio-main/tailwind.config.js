/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Light mode — warm earthy canvas
        parchment: {
          50:  '#FDFCFA',
          100: '#F8F5F0',
          200: '#F2EEE7',
          300: '#E8E2D8',
          400: '#D8D2C8',
          500: '#C4BBAD',
        },
        // Deep brown text & primary UI
        espresso: {
          400: '#7A6358',
          500: '#5E4A40',
          600: '#3B2F2A',
          700: '#2C221E',
          800: '#1E1714',
          900: '#130E0C',
        },
        // Muted olive / sage accent
        sage: {
          300: '#B5C4A0',
          400: '#8FA07A',
          500: '#6B7B4F',
          600: '#556040',
          700: '#3F4830',
        },
        // Dark mode surfaces
        night: {
          bg:      '#0F0D0B',
          surface: '#17140F',
          card:    '#1E1A14',
          lift:    '#26211A',
          border:  '#322B22',
        },
      },
      backgroundImage: {
        'sage-gradient':    'linear-gradient(135deg, #6B7B4F 0%, #8FA07A 100%)',
        'parchment-gradient': 'linear-gradient(160deg, #F8F5F0 0%, #EDE7DC 100%)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
      borderRadius: {
        'glass': '20px',
        'glass-lg': '28px',
        'glass-xl': '36px',
      },
      boxShadow: {
        // Light mode
        'glass':      '0 4px 24px rgba(59, 47, 42, 0.06), 0 1px 4px rgba(59, 47, 42, 0.04)',
        'glass-md':   '0 8px 40px rgba(59, 47, 42, 0.08), 0 2px 8px rgba(59, 47, 42, 0.04)',
        'glass-lg':   '0 20px 60px rgba(59, 47, 42, 0.10), 0 4px 16px rgba(59, 47, 42, 0.06)',
        'glass-hover':'0 24px 64px rgba(59, 47, 42, 0.13), 0 6px 20px rgba(59, 47, 42, 0.07)',
        // Dark mode
        'dark-glass':      '0 4px 24px rgba(0,0,0,0.4)',
        'dark-glass-hover':'0 20px 60px rgba(0,0,0,0.6)',
        // Glow
        'sage-glow':  '0 0 40px rgba(143, 160, 122, 0.25)',
        'sage-glow-sm': '0 0 20px rgba(143, 160, 122, 0.18)',
      },
      blur: {
        'glass': '20px',
        'glass-md': '30px',
      },
      animation: {
        'float':       'float 7s ease-in-out infinite',
        'float-slow':  'float 11s ease-in-out infinite',
        'pulse-soft':  'pulse 4s ease-in-out infinite',
        'spin-slow':   'spin 30s linear infinite',
        'spin-reverse':'spin-reverse 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':       { transform: 'translateY(-18px) rotate(1deg)' },
        },
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to:   { transform: 'rotate(0deg)' },
        },
      },
      transitionTimingFunction: {
        'apple': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
};
