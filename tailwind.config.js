/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,js}",
    "./config/**/*.js",
    "./lib/**/*.js",
    "./vite.config.js",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#173D30",
          deep: "#102B22",
          light: "#215241",
        },
        ivory: {
          DEFAULT: "#F7F1E5",
          warm: "#FAF6EE",
        },
        cream: {
          DEFAULT: "#EDE2CF",
          dark: "#DFD0B8",
        },
        gold: {
          DEFAULT: "#B89552",
          light: "#CDB076",
          muted: "#9E7E40",
        },
        marigold: {
          DEFAULT: "#C98A3A",
          muted: "#B5782E",
        },
        terracotta: {
          DEFAULT: "#9E5A42",
          soft: "#B8745B",
        },
        charcoal: {
          DEFAULT: "#302820",
          muted: "#5A4E43",
        },
        botanical: {
          DEFAULT: "#8B9B7C",
          light: "#A7B599",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Manrope"', "system-ui", "-apple-system", "sans-serif"],
        inter: ['"Manrope"', '"Inter"', "sans-serif"],
      },
      letterSpacing: {
        nav: "0.22em",
        editorial: "0.16em",
        wideLabel: "0.28em",
      },
    },
  },
  plugins: [],
};
