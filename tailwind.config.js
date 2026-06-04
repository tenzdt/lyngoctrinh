/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: 'rgb(var(--color-ink-rgb) / <alpha-value>)',
        cream: 'rgb(var(--color-cream-rgb) / <alpha-value>)',
        accent: {
          DEFAULT: 'rgb(var(--color-brand-rgb) / <alpha-value>)',
          hover: 'rgb(var(--color-brand-hover-rgb) / <alpha-value>)',
          muted: 'var(--color-accent-muted)',
        },
        brand: {
          DEFAULT: 'rgb(var(--color-brand-rgb) / <alpha-value>)',
          hover: 'rgb(var(--color-brand-hover-rgb) / <alpha-value>)',
          deep: 'rgb(var(--color-brand-deep-rgb) / <alpha-value>)',
          muted: 'var(--color-brand-muted)',
        },
        stone: {
          150: 'rgb(var(--color-stone-150-rgb) / <alpha-value>)',
          250: 'rgb(var(--color-stone-250-rgb) / <alpha-value>)',
        },
      },
      maxWidth: {
        prose: '38rem',
      },
      boxShadow: {
        'card-light': 'var(--shadow-card-light)',
        'card-dark': 'var(--shadow-card-dark)',
        education: 'var(--shadow-education)',
      },
      animation: {
        'fade-up': 'fadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fadeIn 1s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
