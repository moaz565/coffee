import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    server: {
        allowedHosts: [
            'writers-capable-acquisition-soonest.trycloudflare.com',
            'frontier-roommate-brush-sydney.trycloudflare.com'
        ]
    }
})
