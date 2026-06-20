import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#07100f",
        mist: "#dff8ef",
        sea: "#2dd4bf",
        ember: "#f5b85a",
        moss: "#9bd67d"
      },
      boxShadow: {
        glow: "0 24px 80px rgba(45, 212, 191, 0.14)",
        amber: "0 18px 60px rgba(245, 184, 90, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
