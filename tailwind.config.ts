import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Rich, reverent color palette for church aesthetic
        gold: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#C9A227",
          600: "#B8860B",
          700: "#92400E",
          800: "#78350F",
          900: "#451A03",
        },
        burgundy: {
          50: "#FDF2F4",
          100: "#FCE7EA",
          200: "#F9D0D7",
          300: "#F4A9B6",
          400: "#EC7A90",
          500: "#8B1538",
          600: "#722F37",
          700: "#5C1A28",
          800: "#4A1521",
          900: "#3D111B",
        },
        navy: {
          50: "#F0F4F8",
          100: "#D9E2EC",
          200: "#BCCCDC",
          300: "#9FB3C8",
          400: "#829AB1",
          500: "#1B3A4B",
          600: "#162F3D",
          700: "#102A43",
          800: "#0D2137",
          900: "#091A2B",
        },
        cream: {
          50: "#FEFDFB",
          100: "#FDF8F3",
          200: "#FAF3E8",
          300: "#F5EBDA",
          400: "#EEE0C8",
          500: "#E6D5B8",
          600: "#D4C4A8",
          700: "#B8A989",
          800: "#998B6F",
          900: "#7A6F59",
        },
        sage: {
          50: "#F6F7F6",
          100: "#E3E8E3",
          200: "#C8D1C7",
          300: "#A3B2A1",
          400: "#7A917A",
          500: "#5C7A5C",
          600: "#4A6349",
          700: "#3D513D",
          800: "#334233",
          900: "#2B372B",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "Cambria", "serif"],
        sans: ["Lato", "Segoe UI", "Tahoma", "sans-serif"],
        display: ["Cinzel", "Playfair Display", "serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "cross-pattern": `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A227' fill-opacity='0.05'%3E%3Cpath d='M28 0h4v60h-4zM0 28h60v4H0z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        "church-gradient": "linear-gradient(135deg, #1B3A4B 0%, #102A43 50%, #091A2B 100%)",
      },
      boxShadow: {
        "elegant": "0 4px 20px -2px rgba(0, 0, 0, 0.1), 0 2px 8px -2px rgba(0, 0, 0, 0.05)",
        "card": "0 10px 40px -10px rgba(0, 0, 0, 0.15)",
        "glow": "0 0 30px rgba(201, 162, 39, 0.2)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;


