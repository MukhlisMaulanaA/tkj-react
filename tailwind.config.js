const colors = require("tailwindcss/colors");

module.exports = {
  purge: ["./src/**/*.{js,jsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        blueGray: colors.blueGray,
        lightBlue: colors.lightBlue,
        brand: {
          DEFAULT: "var(--brand-cyan)",
          ink: "var(--brand-cyan-ink)",
          slate: "var(--brand-slate)",
        },
      },
      fontFamily: {
        sans: ["DM Sans", "Arial", "sans-serif"],
        display: ["Barlow", "Arial Narrow", "sans-serif"],
      },
      borderRadius: { DEFAULT: "4px" },
    },
  },
  plugins: [],
};
