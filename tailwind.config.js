/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#050705',
          900: '#080b08',
          850: '#0b0f0b',
          800: '#10160f',
          700: '#161e15',
          600: '#1e2a1c',
          500: '#2b3a26',
        },
        olive: {
          500: '#6d7d55',
          400: '#8a9a6d',
          300: '#a9b78d',
          200: '#c8d3ae',
        },
        signal: '#c9f24b',
        amber: '#eba94b',
        sand: '#d8cbb0',
        blood: '#c1503a',
      },
      fontFamily: {
        display: ['Oswald', 'Barlow Condensed', 'Impact', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        hud: '0.28em',
        wider2: '0.4em',
      },
      // Full 0–100 opacity scale so HUD tints like /12 or /18 resolve.
      opacity: Object.fromEntries(
        Array.from({ length: 101 }, (_, i) => [i, String(i / 100)]),
      ),
      borderRadius: {
        hud: '2px',
      },
      boxShadow: {
        signal: '0 0 0 1px rgba(201,242,75,0.35), 0 0 28px -6px rgba(201,242,75,0.45)',
        panel: 'inset 0 1px 0 rgba(255,255,255,0.04), 0 24px 60px -30px rgba(0,0,0,0.9)',
      },
      backgroundImage: {
        'hud-grid':
          'linear-gradient(to right, rgba(201,242,75,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(201,242,75,0.055) 1px, transparent 1px)',
        'panel-sheen':
          'linear-gradient(135deg, rgba(255,255,255,0.06), transparent 38%, transparent 62%, rgba(201,242,75,0.05))',
      },
      backgroundSize: {
        'hud-grid': '44px 44px',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
        sweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        scan: 'scan 6s linear infinite',
        blink: 'blink 1.6s ease-in-out infinite',
        sweep: 'sweep 8s linear infinite',
        ticker: 'ticker 38s linear infinite',
        floaty: 'floaty 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
