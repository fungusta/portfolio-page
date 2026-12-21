import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#7F71B9",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#201A72",
          foreground: "#FFFFFF",
        },
        // Text: headings, body copy and meta (dates, stacks). All pass WCAG AA on the background.
        ink: {
          DEFAULT: "#1C1B22",
          soft: "#55535F",
          faint: "#6E6B78",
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
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        sans: ["var(--font-nunito-sans)", "Arial", "sans-serif"],
        serif: ["var(--font-source-serif)", "Georgia", "serif"],
      },
      keyframes: {
        // Rotating hero word: the old word slides up and out as the new one slides up into place
        "word-in": {
          from: { opacity: "0", transform: "translateY(0.6em)" },
        },
        "word-out": {
          to: { opacity: "0", transform: "translateY(-0.6em)" },
        },
      },
      animation: {
        "word-in": "word-in 500ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards",
        "word-out": "word-out 400ms ease-in forwards",
      },
    },
  },
  plugins: [],
};

export default config;
