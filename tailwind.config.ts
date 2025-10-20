import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
    darkMode: "class",
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          espresso: "#4B2E16",
          caramel: "#B86B3D",
          cardamom: "#E8DCC8",
          pistachio: "#2F5D3A",
          mint: "#74A66D",
          sand: "#F6F0E4",
          cream: "#FFF8F0",
        },
        brandAccent: {
          saffron: "#E6A552",
          turkish: "#D4642A",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          1: "hsl(var(--chart-1))",
          2: "hsl(var(--chart-2))",
          3: "hsl(var(--chart-3))",
          4: "hsl(var(--chart-4))",
          5: "hsl(var(--chart-5))",
        },
        "qahwa-brown": "#4B2E16",
        "qahwa-beige": "#F6F0E4",
        "qahwa-green": "#2F5D3A",
        "qahwa-orange": "#D4642A",
      },
      fontFamily: {
        arabic: ["Cairo", "Tajawal", "sans-serif"],
        english: ["Inter", "sans-serif"],
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        soft: "0 20px 40px -24px rgba(75, 46, 22, 0.35)",
        elevated: "0 24px 50px -20px rgba(47, 93, 58, 0.3)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top left, rgba(232, 220, 200, 0.9), transparent 55%), radial-gradient(circle at bottom right, rgba(200, 160, 120, 0.4), transparent 60%)",
        "card-pattern":
          "repeating-linear-gradient(45deg, rgba(184, 107, 61, 0.08) 0, rgba(184, 107, 61, 0.08) 12px, transparent 12px, transparent 24px)",
        "tile-pattern":
          "radial-gradient(circle at 1px 1px, rgba(47, 93, 58, 0.18) 1px, transparent 0)",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
export default config;
