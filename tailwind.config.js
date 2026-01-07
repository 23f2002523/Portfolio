/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#03045e", // Deep ocean blue
                secondary: "#0077b6", // Ocean blue
                accent: "#00b4d8", // Bright cyan
                "accent-hover": "#0096c7", // Darker cyan for hover
                "deep-blue": "#021638", // Very dark blue for backgrounds
                "light-blue": "#90e0ef", // Light sky blue
                "lightest": "#caf0f8", // Lightest blue/cyan
                "text-primary": "#ffffff", // Pure white
                "text-secondary": "#e2e8f0", // Light gray/white
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            container: {
                center: true,
                padding: "2rem",
            },
        },
    },
    plugins: [],
}
