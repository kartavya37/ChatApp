/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                // Example: Define a slightly softer dark theme palette
                'primary': '#2563eb', // Blue for primary actions
                'secondary': '#10b981', // Green for success/online
                'background-start': '#1f2937', // Darker gray-blue
                'background-end': '#111827',   // Even darker gray-blue
                'surface': '#374151',      // Mid-gray for cards/surfaces
                'text-primary': '#f3f4f6',   // Light gray for primary text
                'text-secondary': '#9ca3af', // Muted gray for secondary text
                'border-color': '#4b5563',   // Border color
            },
            animation: {
                'fade-in': 'fadeIn 0.3s ease-out',
                'slide-in-bottom': 'slideInBottom 0.3s ease-out',
                'pulse-subtle': 'pulseSubtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: 0 },
                    '100%': { opacity: 1 },
                },
                slideInBottom: {
                    '0%': { transform: 'translateY(10px)', opacity: 0 },
                    '100%': { transform: 'translateY(0)', opacity: 1 },
                },
                pulseSubtle: {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: .7 },
                }
            }
        },
    },
    plugins: [require("daisyui")],
    // Optional: DaisyUI theme customization
    daisyui: {
        themes: [
            {
                mytheme: { // Custom theme based on above colors
                    "primary": "#2563eb",
                    "secondary": "#10b981",
                    "accent": "#3b82f6", // Example accent
                    "neutral": "#374151",
                    "base-100": "#111827", // Dark background
                    "info": "#0ea5e9",
                    "success": "#10b981",
                    "warning": "#f59e0b",
                    "error": "#ef4444",
                    // Add text colors if needed
                    "--rounded-box": "1rem", // Example: make things rounder
                    "--rounded-btn": "0.5rem", // Example: button rounding
                },
            },
            // You can add more themes like "light" here
        ],
    },
};