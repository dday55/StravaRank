module.exports = {
  content: [
    "./index.html",
    "./scripts/build_seo.py",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        strava: {
          DEFAULT: "#C2410C",
          hover: "#9A3412",
          light: "#EA580C",
          soft: "#FFF1EB",
          border: "#FED7C3",
        },
        slate: {
          400: "#5F6B7C",
          subtle: "#F8FAFC",
          line: "#E2E8F0",
          lineDark: "#CBD5E1",
        },
      },
    },
  },
};
