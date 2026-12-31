/*
  IDDP Pan de Vida — Configuración de Tailwind CSS
  Este archivo debe cargarse DESPUÉS del CDN de Tailwind y ANTES que cualquier HTML
  que use las clases personalizadas brand-*, gold-*, font-serif, shadow-soft, shadow-lift.
*/
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          950: "#0b1f44",
          900: "#163b7a",
          800: "#1e4b96",
          700: "#2560b8",
          50:  "#f2f6fc",
        },
        gold: {
          400: "#f4c542",
          500: "#e9b92f",
          100: "#fff8df",
        },
      },
      fontFamily: {
        sans:  ["DM Sans",  "system-ui", "sans-serif"],
        serif: ["Fraunces", "Georgia",   "serif"],
      },
      boxShadow: {
        soft: "0 10px 40px rgba(22,59,122,0.10)",
        lift: "0 20px 50px rgba(22,59,122,0.16)",
      },
    },
  },
};
