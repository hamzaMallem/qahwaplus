import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Qahwa+ Authentic Colors (from real images)
          rust: "#C76946",        // Primary brand color (logo)
          terracotta: "#D4836F",  // Lighter rust
          cream: "#F5F1ED",       // Interior walls
          warmWhite: "#FDFCFA",   // Clean background
          charcoal: "#2B2B2B",    // Dark text
          softGray: "#8A8A8A",    // Secondary text

          // Dark mode specific colors (HIGH CONTRAST)
          darkBg: "#140F0A",      // Very dark background
          darkCard: "#1F1712",    // Dark card background
          darkText: "#F5F1ED",    // Light text for dark mode
          darkMuted: "#D9CDC0",   // Muted text for dark mode

          // Illustration accent colors
          teal: "#4A9B8E",        // From matcha illustration
          coral: "#E88B6F",       // From matcha illustration
          sage: "#8BB38A",        // From illustrations
          butter: "#F4D47C",      // From illustrations

          // Original kept for compatibility
          espresso: "#4B2E16",
          caramel: "#B86B3D",
          cardamom: "#E8DCC8",
          pistachio: "#2F5D3A",
          mint: "#74A66D",
          sand: "#F6F0E4",
        },
        brandAccent: {
          gold: "#D4A574",        // Brass/gold from lighting
          copper: "#B87D5A",      // Warm metallic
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
        arabic: ["var(--font-tajawal)", "Tajawal", "var(--font-cairo)", "Cairo", "sans-serif"],
        english: ["var(--font-inter)", "Inter", "sans-serif"],
        tajawal: ["var(--font-tajawal)", "Tajawal", "sans-serif"],
        cairo: ["var(--font-cairo)", "Cairo", "sans-serif"],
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
      backgroundSize: {
        "size-200": "200% 200%",
      },
      keyframes: {
        gradient: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        bounce: {
          "0%, 100%": {
            transform: "translateY(-25%)",
            animationTimingFunction: "cubic-bezier(0.8, 0, 1, 1)",
          },
          "50%": {
            transform: "translateY(0)",
            animationTimingFunction: "cubic-bezier(0, 0, 0.2, 1)",
          },
        },
      },
      animation: {
        gradient: "gradient 8s ease infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "bounce-slow": "bounce 3s infinite",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
export default config;
