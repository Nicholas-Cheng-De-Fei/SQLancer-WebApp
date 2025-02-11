import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        environment: 'jsdom', // Use jsdom for testing React components
        setupFiles: './vitest.setup.js', // Path to your setup file
        globals: true, // Enable global test functions (e.g., describe, it)
    },
});
