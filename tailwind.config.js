/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240 10% 98%)',
        accent: 'hsl(208 92.3% 51%)',
        primary: 'hsl(222 47.2% 11.2%)',
        surface: 'hsl(0 0% 100%)',
        'text-primary': 'hsl(222 47.2% 11.2%)',
        'text-secondary': 'hsl(220 7.3% 47.1%)',
        dark: {
          bg: 'hsl(222 84% 4.9%)',
          surface: 'hsl(222 47.4% 11.2%)',
          'surface-2': 'hsl(217 32.6% 17.5%)',
          accent: 'hsl(47 100% 63%)',
          'text-primary': 'hsl(210 40% 98%)',
          'text-secondary': 'hsl(215 20.2% 65.1%)',
        }
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(0, 0%, 0%, 0.08)',
        'card-dark': '0 8px 24px hsla(0, 0%, 0%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}