// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bright-sun': {
          50: 'rgb(var(--color-bright-sun-50) / <alpha-value>)',
          100: 'rgb(var(--color-bright-sun-100) / <alpha-value>)',
          200: 'rgb(var(--color-bright-sun-200) / <alpha-value>)',
          300: 'rgb(var(--color-bright-sun-300) / <alpha-value>)',
          400: 'rgb(var(--color-bright-sun-400) / <alpha-value>)',
          500: 'rgb(var(--color-bright-sun-500) / <alpha-value>)',
          600: 'rgb(var(--color-bright-sun-600) / <alpha-value>)',
          700: 'rgb(var(--color-bright-sun-700) / <alpha-value>)',
          800: 'rgb(var(--color-bright-sun-800) / <alpha-value>)',
          900: 'rgb(var(--color-bright-sun-900) / <alpha-value>)',
          950: 'rgb(var(--color-bright-sun-950) / <alpha-value>)',
        },
        'mine-shaft': {
            '50': '#f6f6f6',
            '100': '#e7e7e7',
            '200': '#d1d1d1',
            '300': '#b0b0b0',
            '400': '#888888',
            '500': '#6d6d6d',
            '600': '#5d5d5d',
            '700': '#4f4f4f',
            '800': '#454545',
            '900': '#3d3d3d',
            '950': '#2d2d2d',
        },
      },
    },
  },
  plugins: [],
};
