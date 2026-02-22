import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './src/app/**/*.{js,ts,jsx,tsx}',
        './src/components/**/*.{js,ts,jsx,tsx}',
        './src/lib/**/*.{js,ts,jsx,tsx}'
    ],
    theme: {
        extend: {
            colors: {
                primary: '#1E3A8A',   // Azul escuro
                secondary: '#22D3EE', // Azul claro/ciano
                success: '#10B981',   // Verde progresso
                neutral: '#F3F4F6',   // Cinza neutro
            },
            fontFamily: {
                heading: ['Poppins', 'sans-serif'],
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
export default config
