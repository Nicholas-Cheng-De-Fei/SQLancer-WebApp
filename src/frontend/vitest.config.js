import { defineConfig } from 'vitest/config';
import jsconfigPaths from 'vite-jsconfig-paths'
import react from "@vitejs/plugin-react"

export default defineConfig({
    test: {
        environment: 'jsdom',
        setupFiles: './vitest.setup.js',
        globals: true,
    },
    plugins: [jsconfigPaths(), react()]
});
