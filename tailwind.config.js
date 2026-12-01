/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        espresso: 'rgb(var(--espresso-rgb) / <alpha-value>)',
        roast: 'rgb(var(--roast-rgb) / <alpha-value>)',
        crema: 'rgb(var(--crema-rgb) / <alpha-value>)',
        milk: 'rgb(var(--milk-rgb) / <alpha-value>)',
        brass: 'rgb(var(--brass-rgb) / <alpha-value>)',
        berry: 'rgb(var(--berry-rgb) / <alpha-value>)',
        ink: 'rgb(var(--ink-rgb) / <alpha-value>)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        editorial: '4px',
        card: '6px',
      },
      letterSpacing: {
        label: '0.2em',
      },
      boxShadow: {
        editorial: '0 16px 40px -12px rgba(30, 20, 15, 0.08)',
        card: '0 8px 24px -8px rgba(30, 20, 15, 0.06)',
        header: '0 10px 30px -14px rgba(30, 20, 15, 0.12)',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
