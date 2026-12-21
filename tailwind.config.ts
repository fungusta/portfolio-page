import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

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
      // Blog post body (`prose`), in the site's ink palette with indigo links
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "#55535F",
            "--tw-prose-headings": "#1C1B22",
            "--tw-prose-lead": "#55535F",
            "--tw-prose-links": "#201A72",
            "--tw-prose-bold": "#1C1B22",
            "--tw-prose-counters": "#6E6B78",
            "--tw-prose-bullets": "#6E6B78",
            "--tw-prose-hr": "rgb(28 27 34 / 0.1)",
            "--tw-prose-quotes": "#55535F",
            "--tw-prose-quote-borders": "rgb(28 27 34 / 0.15)",
            "--tw-prose-captions": "#6E6B78",
            "--tw-prose-code": "#1C1B22",
            "--tw-prose-pre-code": "#1C1B22",
            "--tw-prose-pre-bg": "#F4F3F0",
            "--tw-prose-th-borders": "rgb(28 27 34 / 0.15)",
            "--tw-prose-td-borders": "rgb(28 27 34 / 0.1)",
            fontSize: "inherit",
            a: {
              fontWeight: "inherit",
              textDecorationColor: "rgb(32 26 114 / 0.3)",
              textUnderlineOffset: "4px",
              "&:hover": { textDecorationColor: "#201A72" },
            },
            "h2, h3, h4": { letterSpacing: "-0.01em" },
            // Inline code as a soft chip, without the default backtick quotes
            ":not(pre) > code": {
              fontWeight: "inherit",
              backgroundColor: "#F4F3F0",
              borderRadius: "0.25rem",
              padding: "0.15em 0.35em",
            },
            "code::before": { content: "none" },
            "code::after": { content: "none" },
            pre: { border: "1px solid rgb(28 27 34 / 0.1)", borderRadius: "0.5rem" },
            blockquote: { fontStyle: "normal" },
            // No automatic curly quotes around blockquotes
            "blockquote p:first-of-type::before": { content: "none" },
            "blockquote p:last-of-type::after": { content: "none" },
            img: { borderRadius: "0.5rem" },
          },
        },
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
  plugins: [typography],
};

export default config;
