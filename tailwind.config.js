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
        background: 'hsl(220, 15%, 8%)',
        foreground: 'hsl(220, 15%, 95%)',
        card: 'hsl(220, 15%, 12%)',
        'card-foreground': 'hsl(220, 15%, 95%)',
        primary: 'hsl(230, 70%, 50%)',
        'primary-foreground': 'hsl(0, 0%, 100%)',
        accent: 'hsl(170, 70%, 45%)',
        'accent-foreground': 'hsl(220, 15%, 8%)',
        muted: 'hsl(220, 15%, 20%)',
        'muted-foreground': 'hsl(220, 15%, 70%)',
        border: 'hsl(220, 15%, 20%)',
        input: 'hsl(220, 15%, 15%)',
        ring: 'hsl(230, 70%, 50%)',
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
      },
      spacing: {
        'xl': '24px',
        'lg': '16px',
        'md': '8px',
        'sm': '4px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.2s ease-in-out',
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
      },
    },
  },
  plugins: [],
}
