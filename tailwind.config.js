export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        slate: {
          50: "#F6F7F9",
          100: "#EDEFF3",
          200: "#DCE0E7",
          300: "#C5CBD6",
          400: "#9AA3B2",
          500: "#687083",
          600: "#4B5263",
          700: "#343B4A",
          800: "#232936",
          900: "#161A22",
          950: "#0D0F14",
        },
        brand: {
          50: "#FFF1F1",
          100: "#FFE1E1",
          200: "#FFC8C9",
          300: "#FF9EA0",
          400: "#FF6B6E",
          500: "#DA3A3E",
          600: "#C22E34",
          700: "#A0262B",
          800: "#84232A",
          900: "#6E2127",
          950: "#3D0D11",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 60px rgba(218, 58, 62, 0.18)",
      },
    },
  },
  plugins: [],
};
