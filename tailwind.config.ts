import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-manrope)", "sans-serif"]
      },
      colors: {
        ink: "#07111f",
        night: "#040816",
        calm: {
          50: "#eefbff",
          100: "#d9f5ff",
          200: "#b6ecff",
          300: "#83dfff",
          400: "#49cbf2",
          500: "#0bb4dc",
          600: "#0d8ead",
          700: "#117088",
          800: "#155c70",
          900: "#174c5d"
        },
        mint: {
          50: "#eefcf7",
          100: "#d5f8eb",
          200: "#aef0d8",
          300: "#79e2bf",
          400: "#42cfa1",
          500: "#1fb487",
          600: "#16916d",
          700: "#15745a",
          800: "#165c49",
          900: "#164c3e"
        }
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(circle at top left, rgba(93,205,255,0.28), transparent 32%), radial-gradient(circle at 75% 15%, rgba(107,255,193,0.18), transparent 25%), linear-gradient(180deg, rgba(6,11,22,1) 0%, rgba(8,14,28,1) 40%, rgba(9,16,31,1) 100%)",
        "soft-glow":
          "linear-gradient(135deg, rgba(255,255,255,0.32), rgba(255,255,255,0.08))"
      },
      boxShadow: {
        glass: "0 20px 60px rgba(8, 18, 34, 0.24)",
        soft: "0 18px 40px rgba(2, 10, 20, 0.12)"
      },
      borderRadius: {
        xl2: "1.5rem"
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        }
      }
    }
  },
  plugins: []
};

export default config;
