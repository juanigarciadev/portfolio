import type { Config } from "tailwindcss";
const { default: flattenColorPalette } = require("tailwindcss/lib/util/flattenColorPalette");

const config: Config = {
    content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
    theme: {
        extend: {
            fontFamily: {
                display: ["var(--font-display)", "Georgia", "serif"],
                text: ["var(--font-text)", "system-ui", "sans-serif"],
            },
            colors: {
                night: "#000000",
                ink: "#eceef2",
                soft: "#9298a6",
                mark: "#8ea6ff",
                line: "#eceef229",
            },
			screens: {
				"2xl": { max: "1535px" },
				// => @media (max-width: 1535px) { ... }
		  
				xl: { max: "1279px" },
				// => @media (max-width: 1279px) { ... }
		  
				lg: { max: "1023px" },
				// => @media (max-width: 1023px) { ... }
		  
				md: { max: "767px" },
				// => @media (max-width: 767px) { ... }
		  
				sm: { max: "639px" },
				// => @media (max-width: 639px) { ... }
		  
				xs: { max: "430px" },
				// => @media (max-width: 430px) { ... }
			  },
        },
    },
    plugins: [addVariablesForColors],
};

// This plugin adds each Tailwind color as a global CSS variable, e.g. var(--gray-200).
function addVariablesForColors({ addBase, theme }: any) {
    let allColors = flattenColorPalette(theme("colors"));
    let newVars = Object.fromEntries(Object.entries(allColors).map(([key, val]) => [`--${key}`, val]));

    addBase({
        ":root": newVars,
    });
}
export default config;
