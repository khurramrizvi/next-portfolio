/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: 'var(--background)',
        },
        foreground: 'var(--foreground)',
        primary: {
          DEFAULT: 'var(--primary)',
          focus: 'var(--primary-focus)',
          'on-dark': 'var(--primary-on-dark)',
        },
        ink: 'var(--ink)',
        body: 'var(--body)',
        'body-muted': 'var(--body-muted)',
        'ink-muted': {
          '80': 'var(--ink-muted-80)',
          '48': 'var(--ink-muted-48)',
        },
        canvas: {
          DEFAULT: 'var(--canvas)',
          parchment: 'var(--canvas-parchment)',
        },
        surface: {
          pearl: 'var(--surface-pearl)',
          'tile-1': 'var(--surface-tile-1)',
          'tile-2': 'var(--surface-tile-2)',
          'tile-3': 'var(--surface-tile-3)',
          black: 'var(--surface-black)',
        },
        divider: {
          soft: 'var(--divider-soft)',
        },
        hairline: 'var(--hairline)',
        semantic: {
          success: 'var(--success)',
          warning: 'var(--warning)',
          error: 'var(--error)',
        },
        'on-primary': 'var(--on-primary)',
        'on-dark': 'var(--on-dark)',
      },
      fontFamily: {
        'display': ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        'sans': ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        'mono': ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
      },
      fontSize: {
        'xs': '0.75rem',
        'sm': '0.875rem',
        'base': '1.0625rem',
        'lg': '1.125rem',
        'xl': '1.25rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
        '5xl': '3rem',
        '6xl': '3.5rem',
      },
      fontWeight: {
        'light': '300',
        'normal': '400',
        'semibold': '600',
        'bold': '700',
      },
      borderRadius: {
        'none': '0px',
        'xs': '5px',
        'sm': '8px',
        'md': '11px',
        'lg': '18px',
        'pill': '9999px',
        'full': '9999px',
      },
    },
  },
  plugins: [],
}
