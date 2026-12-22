import path from 'path';
import { fileURLToPath } from 'url';
import { createMainConfig } from '@talend/scripts-config-storybook-lib/main';

const STORIES = [
	{
		titlePrefix: 'Design System',
		directory: `../../design-system/src`,
		files: `**/*.stories.@(tsx)`,
	},
	`../../components/src/**/*.stories.@(jsx|tsx)`,
	`../../forms/@(src|stories)/**/*.stories.@(jsx|tsx)`,
	`../../dataviz/src/**/*.stories.@(jsx|tsx)`,
	`../../icons/stories/**/*.stories.@(jsx|tsx)`,
	`../../faceted-search/stories/**/*.stories.@(jsx|tsx)`,
];

const dirname = path.dirname(fileURLToPath(import.meta.url));

const config = await createMainConfig({
	stories: STORIES,
});

export default {
	...config,
	// Load a single instance of @talend/design-system: the "Design System" stories import
	// ../../design-system/src directly, so every other import of the package (preview, components,
	// forms...) must resolve to the same sources, otherwise module-level state (IconsProvider) is duplicated.
	viteFinal: async (viteConfig, options) => {
		const base = config.viteFinal ? await config.viteFinal(viteConfig, options) : viteConfig;
		const alias = base.resolve?.alias;
		return {
			...base,
			resolve: {
				...base.resolve,
				alias: [
					{
						find: /^@talend\/design-system$/,
						replacement: path.resolve(dirname, '../../design-system/src/index.ts'),
					},
					...(Array.isArray(alias)
						? alias
						: Object.entries(alias || {}).map(([find, replacement]) => ({ find, replacement }))),
				],
			},
		};
	},
};
