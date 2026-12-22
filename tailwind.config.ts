import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { navy: "#101827", panel: "#17243A", electric: "#2563EB", aqua: "#38BDF8", violet: "#8B5CF6" }, boxShadow: { glow: "0 12px 35px rgba(37,99,235,.22)" } } }, plugins: [] };
export default config;
