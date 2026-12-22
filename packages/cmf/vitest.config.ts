import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [react({ include: /\.[jt]sx?$/ })],
	oxc: {
		lang: 'tsx',
		include: /.*\.[jt]sx?$/,
		jsx: { runtime: 'automatic' },
	},
	test: {
		globals: true,
		environment: 'jsdom',
		setupFiles: ['src/test-setup.ts'],
		include: ['src/**/*.test.{js,jsx,ts,tsx}', '{src/**/,}__tests__/**/*.{js,jsx,ts,tsx}'],
		exclude: ['lib/**', 'lib-esm/**', 'node_modules/**'],
		coverage: {
			provider: 'v8',
			reporter: ['text', 'json-summary'],
		},
	},
});
