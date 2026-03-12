import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './entrypoints/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Background layers
        'bg-base': '#f2ece4',
        'bg-surface': '#f7f3ee',
        'bg-elevated': '#faf8f5',
        'bg-sunken': '#ede7dd',
        'bg-hover': '#ece5db',
        
        // Text hierarchy
        'text-primary': '#2c2520',
        'text-secondary': '#6b5c52',
        'text-tertiary': '#9c8b82',
        'text-disabled': '#c4b8b0',
        'text-inverse': '#faf8f5',
        
        // Accent & Brand
        'accent-primary': '#c97d3a',
        'accent-warm': '#e8a96a',
        'accent-muted': '#f0d9bf',
        
        // Action colors
        'action-cta-bg': '#221a16',
        'action-cta-fg': '#faf8f5',
        'action-danger': '#c0392b',
        'action-success': '#5a8a5a',
        
        // Border
        'border-subtle': 'rgba(100, 75, 60, 0.10)',
        'border-default': 'rgba(100, 75, 60, 0.18)',
        'border-strong': 'rgba(100, 75, 60, 0.35)',
        
        // Code block
        'code-block': '#1E1E1E',
      },
      fontFamily: {
        'display': ['Lora', 'Georgia', 'serif'],
        'body': ['DM Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'xs': '11px',
        'sm': '13px',
        'base': '15px',
        'md': '17px',
        'lg': '20px',
        'xl': '24px',
        '2xl': '30px',
        '3xl': '38px',
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
        '16': '64px',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'full': '999px',
      },
      boxShadow: {
        'xs': '0 1px 2px rgba(60, 40, 25, 0.06)',
        'sm': '0 2px 8px rgba(60, 40, 25, 0.08)',
        'md': '0 4px 16px rgba(60, 40, 25, 0.10)',
        'lg': '0 8px 32px rgba(60, 40, 25, 0.12)',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        'fast': '120ms',
        'base': '200ms',
        'slow': '350ms',
      },
    },
  },
  plugins: [],
};

export default config;
