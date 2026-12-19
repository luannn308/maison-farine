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
        linen: "#FAF7F2",
        cream: "#F2ECE2",
        parchment: "#FFFFFF",
        hairline: "#E5DDD0",
        ink: "#231B16",
        walnut: "#5E5148",
        sage: {
          DEFAULT: "#234232",
          dark: "#193125",
          soft: "#E7EEE9",
        },
        crust: {
          DEFAULT: "#B87D3B",
          light: "#D7B88E",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
