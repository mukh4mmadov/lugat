const tone = (name, rgb) => `rgb(var(--${name}, ${rgb}) / <alpha-value>)`;

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        slate: {
          50: tone("slate-50", "246 247 249"),
          100: tone("slate-100", "237 239 243"),
          200: tone("slate-200", "220 224 231"),
          300: tone("slate-300", "197 203 214"),
          400: tone("slate-400", "154 163 178"),
          500: tone("slate-500", "98 106 125"),
          600: tone("slate-600", "75 82 99"),
          700: tone("slate-700", "52 59 74"),
          800: tone("slate-800", "35 41 54"),
          900: tone("slate-900", "22 26 34"),
          950: tone("slate-950", "13 15 20"),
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
        gold: {
          200: "#F6E3B0",
          300: "#EFD08A",
          400: "#E6BB62",
          500: "#D9A441",
          600: "#B88426",
          700: "#8A6416",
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
