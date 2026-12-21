import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFile } from 'node:fs/promises';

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
	plugins: [react()],
	// esbuild: {
	// 	loader: 'jsx',
	// 	include: /src\/.*\.jsx?$/,
	// 	exclude: [],
	// },
	optimizeDeps: {
		force: true,
		rolldownOptions: {
			plugins: [fixReactVirtualized],
		},
	},
});
