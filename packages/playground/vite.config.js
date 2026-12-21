/* eslint-disable import/no-extraneous-dependencies */
import react from '@vitejs/plugin-react';
import fs from 'fs';
import { readFile } from 'node:fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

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

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [
		react(),
		{
			name: 'configure-static-files',
			configureServer(server) {
				server.middlewares.use((req, res, next) => {
					if (req.url === '/settings.json') {
						const filePath = path.resolve(__dirname, 'src/settings/settings.json');
						const fileContents = fs.readFileSync(filePath, 'utf-8');
						res.end(fileContents);
						return;
					}
					next();
				});
			},
		},
	],
	optimizeDeps: {
		rolldownOptions: {
			plugins: [fixReactVirtualized],
		},
	},
	resolve: {
		alias: {
			'~@talend/bootstrap-sass/assets/stylesheets/bootstrap/mixins': fileURLToPath(
				import.meta.resolve('@talend/bootstrap-sass/assets/stylesheets/bootstrap/mixins'),
			),
			'~@talend/bootstrap-theme/src/theme/guidelines': fileURLToPath(
				import.meta.resolve('@talend/bootstrap-theme/src/theme/guidelines'),
			),
			'~@talend/bootstrap-theme/src/theme/animation': fileURLToPath(
				import.meta.resolve('@talend/bootstrap-theme/src/theme/animation'),
			),
			'~@talend/design-tokens/lib/tokens': fileURLToPath(
				import.meta.resolve('@talend/design-tokens/lib/tokens'),
			),
		},
	},
});
