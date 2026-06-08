import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111827',
        coal: '#0B1220',
        steel: '#334155',
        gold: '#D89A2B',
        amberSoft: '#FFF4DC',
        blueDeep: '#123A5D',
        blueSoft: '#EAF2FA'
      },
      boxShadow: {
        card: '0 18px 60px rgba(15, 23, 42, 0.10)'
      }
    }
  },
  plugins: []
};

export default config;
