/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#0056b3', // High contrast blue
                secondary: '#f8f9fa', // Light gray for backgrounds
                accent: '#d63384', // Distinct accent
                text: '#212529', // Dark text
            },
            fontSize: {
                'xl-base': '1.25rem', // Larger base font
            }
        },
    },
    plugins: [],
}
