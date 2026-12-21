import react from '@vitejs/plugin-react';
import { readFile } from 'node:fs/promises';
import { defineConfig } from 'vitest/config';

// Rolldown (vite 8) port of esbuild-plugin-react-virtualized: react-virtualized ships an ES build
// whose WindowScroller/utils/onScroll.js imports a flow proptype that does not exist.
const fixReactVirtualized = {
	name: 'fix-react-virtualized',
	load: {
		filter: {
			id: /react-virtualized[/\\]dist[/\\]es[/\\]WindowScroller[/\\]utils[/\\]onScroll\.js$/,
		},
		async handler(id) {
			const code = await readFile(id, 'utf8');
			return code.replace(
				/import { bpfrpt_proptype_WindowScroller } from ['"]\.\.\/WindowScroller\.js['"];/,
				'',
			);
		},
	},
};

export default defineConfig({
	plugins: [react({ include: /\.[jt]sx?$/ })],
	css: {
		modules: {
			generateScopedName: '[local]',
		},
	},
	oxc: {
		lang: 'tsx',
		include: /src\/.*\.[jt]sx?$/,
		exclude: [],
		jsx: { runtime: 'automatic' },
	},
	optimizeDeps: {
		rolldownOptions: {
			plugins: [fixReactVirtualized],
		},
	},
	test: {
		globals: true,
		environment: 'jsdom',
		environmentOptions: {
			jsdom: {
				url: 'http://localhost',
			},
		},
		setupFiles: ['src/test-setup.js'],
		include: ['src/**/*.test.{js,jsx,ts,tsx}'],
		exclude: ['lib/**', 'lib-esm/**'],
		coverage: {
			provider: 'v8',
			reporter: ['text', 'json-summary'],
		},
	},
});
