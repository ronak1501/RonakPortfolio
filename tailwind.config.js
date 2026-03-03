/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'brand': {
                    dark: '#030712', // Very dark blue/gray for background
                    blue: '#3b82f6', // Electric blue accent
                    purple: '#8b5cf6', // Soft purple gradient
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
