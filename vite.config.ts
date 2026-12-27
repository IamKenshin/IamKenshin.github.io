import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative asset paths work both at username.github.io and at /<repo-name>/.
export default defineConfig({ base: './', plugins: [react()] });
