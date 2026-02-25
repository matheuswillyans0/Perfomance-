// tailwind.config.ts corrigido
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        // REMOVEMOS O HSL() DAS VARIÁVEIS
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        navy: {
          DEFAULT: "var(--navy)",
          foreground: "var(--navy-foreground)",
          light: "var(--navy-light)",
        },
        puxada: {
          DEFAULT: "var(--puxada)",
          foreground: "var(--puxada-foreground)",
        },
        success: {
          DEFAULT: "var(--success)",
          foreground: "var(--success-foreground)",
        },
        warning: {
          DEFAULT: "var(--warning)",
          foreground: "var(--warning-foreground)",
        },
        // ... repita o mesmo padrão para secondary, destructive, muted, accent, popover, card e sidebar
      },
      // ... restante dos keyframes e animações permanecem iguais
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
