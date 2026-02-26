/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // Medieval Theme Colors
        midnight: "#0f0f14",
        navy: {
          DEFAULT: "#1a1a2e",
          light: "#252542",
          dark: "#0f0f1a",
        },
        burgundy: {
          DEFAULT: "#6b1a1a",
          light: "#8b2525",
          dark: "#4a0f0f",
        },
        gold: {
          DEFAULT: "#d4af37",
          light: "#e8c547",
          dark: "#b8941f",
          pale: "#f4e4a6",
        },
        parchment: {
          DEFAULT: "#f5e6c8",
          light: "#faf3e0",
          dark: "#e8d4a8",
          aged: "#d4c494",
        },
        ink: {
          DEFAULT: "#2a2a2a",
          light: "#4a4a4a",
          dark: "#1a1a1a",
        },
        ember: {
          DEFAULT: "#ff6b35",
          glow: "#ff8c42",
          dim: "#cc4a1a",
        },
      },
      fontFamily: {
        medieval: ['Cinzel', 'serif'],
        body: ['Cormorant Garamond', 'serif'],
        calligraphy: ['Tangerine', 'cursive'],
        accent: ['Uncial Antiqua', 'cursive'],
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        glow: "0 0 20px rgba(212, 175, 55, 0.3)",
        "glow-lg": "0 0 40px rgba(212, 175, 55, 0.4)",
        "glow-gold": "0 0 30px rgba(212, 175, 55, 0.5)",
        "glow-ember": "0 0 20px rgba(255, 107, 53, 0.4)",
        parchment: "inset 0 0 60px rgba(0,0,0,0.1), 0 4px 20px rgba(0,0,0,0.3)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(212, 175, 55, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(212, 175, 55, 0.6)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(5deg)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
          "25%, 75%": { opacity: "0.9" },
        },
        "ink-spread": {
          "0%": { transform: "scale(0)", opacity: "0" },
          "50%": { opacity: "0.3" },
          "100%": { transform: "scale(2)", opacity: "0" },
        },
        "scroll-unroll": {
          "0%": { transform: "scaleY(0.1)", opacity: "0" },
          "100%": { transform: "scaleY(1)", opacity: "1" },
        },
        "text-reveal": {
          "0%": { clipPath: "inset(0 100% 0 0)" },
          "100%": { clipPath: "inset(0 0 0 0)" },
        },
        ember: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "1" },
          "100%": { transform: "translateY(-100vh) scale(0.3)", opacity: "0" },
        },
        "border-glow": {
          "0%, 100%": { borderColor: "rgba(212, 175, 55, 0.3)" },
          "50%": { borderColor: "rgba(212, 175, 55, 0.8)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
        "float-slow": "float-slow 6s ease-in-out infinite",
        flicker: "flicker 2s ease-in-out infinite",
        "ink-spread": "ink-spread 1s ease-out forwards",
        "scroll-unroll": "scroll-unroll 0.5s ease-out forwards",
        "text-reveal": "text-reveal 1s ease-out forwards",
        ember: "ember 8s linear infinite",
        "border-glow": "border-glow 2s ease-in-out infinite",
      },
      backgroundImage: {
        "parchment-texture": "url('/textures/parchment.png')",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gold-gradient": "linear-gradient(135deg, #d4af37 0%, #f4e4a6 50%, #d4af37 100%)",
        "dark-gradient": "linear-gradient(180deg, #0f0f14 0%, #1a1a2e 100%)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
