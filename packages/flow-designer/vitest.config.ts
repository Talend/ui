import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [react({ include: /\.[jt]sx?$/ })],
	oxc: {
		lang: 'tsx',
		include: /src\/.*\.[jt]sx?$/,
		exclude: [],
		jsx: { runtime: 'automatic' },
	},
	test: {
		globals: true,
		environment: 'jsdom',
		setupFiles: ['test/test-setup.js'],
		include: ['src/**/*.test.{js,jsx,ts,tsx}'],
		exclude: ['lib/**', 'lib-esm/**'],
		coverage: {
			provider: 'v8',
			reporter: ['text', 'json-summary'],
		},
	},
});
