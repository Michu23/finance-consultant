// tailwind.config.js
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",       // App Router files
        "./src/**/*.{js,ts,jsx,tsx}",       // if you use src/
        "./pages/**/*.{js,ts,jsx,tsx}",     // if you use Pages Router
        "./node_modules/@relume_io/relume-ui/dist/**/*.{js,ts,jsx,tsx}"
    ],
    presets: [require("@relume_io/relume-tailwind")],
    theme: {
        extend: {
            colors: {
                primary: '#052F2B',
                'primary-dark': '#041f1c',
                'primary-light': '#074540',
            },
        },
    },
    plugins: [],
};
