/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      // [AI] Kleuren van SpineApp (zelfde waarden als src/constants/colors.ts)
      colors: {
        paper: "#FAF6F0",
        card: "#FFFFFF",
        ink: "#2B211B",
        muted: "#8A7B70",
        line: "#E8DFD4",
        accent: {
          DEFAULT: "#7A1F2B",
          soft: "#F5E9EA",
        },
        danger: "#B42318",
      },
    },
  },
  plugins: [],
};
