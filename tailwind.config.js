/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 40% 96.1%)',
        accent: 'hsl(262 52.4% 61.2%)',
        primary: 'hsl(220 89.9% 50%)',
        surface: 'hsl(0 0% 100%)',
        'text-primary': 'hsl(220 89.9% 50%)',
        'text-secondary': 'hsl(220 8.9% 46.1%)',
        purple: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7c3aed',
          800: '#6b21a8',
          900: '#581c87',
        },
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '24px',
      },
      spacing: {
        sm: '8px',
        md: '12px',
        lg: '20px',
        xl: '32px',
      },
      boxShadow: {
        card: '0 4px 8px hsla(0, 0%, 0%, 0.1)',
        modal: '0 12px 32px hsla(0, 0%, 0%, 0.16)',
      },
      fontSize: {
        caption: ['0.875rem', { fontWeight: '500', lineHeight: '1' }],
        body: ['1rem', { fontWeight: '400', lineHeight: '1.75' }],
        heading: ['1.5rem', { fontWeight: '700', lineHeight: '1.375' }],
        display: ['3rem', { fontWeight: '800', lineHeight: '1.125' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
