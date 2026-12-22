/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./content/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#12152c",
        soft: "#4d5375",
        line: "#cfd3e6",
        mist: "#c9cee9",
        cyan: { DEFAULT: "#00d4ff" },
        rose: { DEFAULT: "#ff8ba6" },
      },
      fontFamily: {
        sans: ["var(--font-text)", "system-ui", "sans-serif"],
        pixel: ["var(--font-pixel)", "var(--font-text)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
