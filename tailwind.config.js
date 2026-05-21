/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f4f6fe',
          100: '#ebeffd',
          200: '#dce3fc',
          300: '#c1ccfa',
          400: '#9caaf7',
          500: '#6366f1', // Vibrant Royal Blue/Indigo
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#030712',
        },
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#10b981',
          600: '#059669',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#f59e0b',
          600: '#d97706',
        },
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        'brand-sm': '8px',
        'brand-md': '14px',
        'brand-lg': '20px',
        'brand-xl': '28px',
      },
      boxShadow: {
        'card': '0 12px 36px -12px rgba(2, 6, 23, 0.06)',
        'card-hover': '0 20px 48px -12px rgba(2, 6, 23, 0.12)',
        'button': '0 4px 14px 0 rgba(79, 70, 229, 0.25)',
        'button-hover': '0 6px 20px 0 rgba(79, 70, 229, 0.35)',
        'input-focus': '0 0 0 4px rgba(99, 102, 241, 0.12)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.04)',
      },
      screens: {
        'xs': '400px',
        // default breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
      },
    },
  },
  plugins: [],
}
