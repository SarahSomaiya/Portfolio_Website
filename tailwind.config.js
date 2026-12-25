/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Manrope"', "system-ui", "sans-serif"],
        manrope: ['"Manrope"', "system-ui", "sans-serif"],
        space: ['"Space Grotesk"', '"Manrope"', "system-ui", "sans-serif"],
        satisfy: ['"Satisfy"', '"Cormorant Garamond"', "Georgia", "cursive"],
        lobster: ['"Lobster"', "Georgia", "cursive"],
        nunito: ['"Nunito Sans"', '"Manrope"', "system-ui", "sans-serif"],
        georgia: ["Georgia", '"Cormorant Garamond"', "serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
        jakarta: ['"Manrope"', "system-ui", "sans-serif"],
        instrument: ['"Space Grotesk"', '"Manrope"', "system-ui", "sans-serif"],
        dm: ['"Manrope"', "system-ui", "sans-serif"],
        syne: ['"Space Grotesk"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        editorial: ['"Cormorant Garamond"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
