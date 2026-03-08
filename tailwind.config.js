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
        bg: '#060810',
        bg2: '#0b0f1a',
        card: '#0e1628',
        accent: '#00f0ff',
        violet: '#7b2fff',
        gold: '#ffd166',
        danger: '#ff3860',
        muted: '#7c84a3',
      },
      fontFamily: {
        rajdhani: ['Rajdhani', 'sans-serif'],
        exo: ['"Exo 2"', 'sans-serif'],
        mono: ['"Share Tech Mono"', 'monospace'],
      },
      animation: {
        'float1': 'float1 8s ease-in-out infinite',
        'float2': 'float2 10s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
        'ticker': 'ticker 20s linear infinite',
        'gamepulse': 'gamePulse 3s ease-in-out infinite',
        'floatbadge': 'floatBadge 4s ease-in-out infinite',
        'floatbadge2': 'floatBadge 4s 2s ease-in-out infinite',
        'glitch1': 'glitch1 4s infinite',
        'glitch2': 'glitch2 4s infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        float1: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '50%': { transform: 'translate(-30px,40px) scale(1.1)' },
        },
        float2: {
          '0%,100%': { transform: 'translate(0,0)' },
          '50%': { transform: 'translate(20px,-30px)' },
        },
        pulseDot: {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(0.7)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        ticker: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        gamePulse: {
          '0%,100%': { opacity: '0.7' },
          '50%': { opacity: '1' },
        },
        floatBadge: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        glitch1: {
          '0%,85%,100%': { transform: 'translate(-2px)', opacity: '0' },
          '87%': { transform: 'translate(3px,-2px)', opacity: '1' },
          '89%': { transform: 'translate(-3px,2px)', opacity: '1' },
          '91%': { opacity: '0' },
        },
        glitch2: {
          '0%,85%,100%': { transform: 'translate(2px)', opacity: '0' },
          '87%': { transform: 'translate(-3px,2px)', opacity: '1' },
          '89%': { transform: 'translate(3px,-2px)', opacity: '1' },
          '91%': { opacity: '0' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
      clipPath: {
        hex: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
        skew: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
        'skew-sm': 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(0,240,255,0.3)',
        'glow-lg': '0 0 80px rgba(0,240,255,0.4)',
        'glow-violet': '0 0 40px rgba(123,47,255,0.3)',
      },
    },
  },
  plugins: [],
}
