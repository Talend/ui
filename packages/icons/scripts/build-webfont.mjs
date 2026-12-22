import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { webfont } from 'webfont';
import { legacyShapesToPaths } from './legacy-shapes.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const svgDir = path.join(rootDir, 'src', 'svg');
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(rootDir, 'src', 'talendicons.template.njk');

const FONT_NAME = 'talendicons';
const CSS_CLASS_NAME = 'icon';
const FIRST_CODEPOINT = 0xf101;
const FONT_FORMATS = ['eot', 'woff', 'woff2', 'ttf', 'svg'];

const T_SHIRT_SIZES = ['XS', 'S', 'M', 'L'];

function isTShirtSize(name) {
	return T_SHIRT_SIZES.includes(name);
}

function sortedEntries(dir) {
	return fs.readdirSync(dir).sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
}

function collectIcons(dir) {
	const entries = sortedEntries(dir);
	const items = [];
	const seen = new Set();
	for (const entry of entries) {
		const abs = path.join(dir, entry);
		const stat = fs.statSync(abs);
		if (stat.isDirectory()) {
			for (const item of collectIcons(abs)) {
				if (seen.has(item.id)) {
					throw new Error(`Icon ${item.id} already included in the bundle`);
				}
				seen.add(item.id);
				items.push(item);
			}
			continue;
		}
		if (!entry.endsWith('.svg')) continue;
		const basename = path.basename(entry, '.svg');
		const parent = path.basename(path.dirname(abs));
		const id = isTShirtSize(parent) ? `${basename}:${parent}` : basename;
		if (seen.has(id)) {
			throw new Error(`Icon ${id} already included in the bundle`);
		}
		seen.add(id);
		items.push({ id, abs });
	}
	return items;
}

async function main() {
	const icons = collectIcons(svgDir);
	const byPath = new Map(
		icons.map((icon, index) => [
			icon.abs,
			{ name: icon.id, unicode: [String.fromCodePoint(FIRST_CODEPOINT + index)] },
		]),
	);

	const result = await webfont({
		// fantasticon fed the glyphs in descending name order; keep it so the fonts stay identical
		files: [...icons]
			.sort((a, b) => b.id.localeCompare(a.id, undefined, { sensitivity: 'base' }))
			.map(icon => icon.abs),
		fontName: FONT_NAME,
		formats: FONT_FORMATS,
		template: templatePath,
		templateClassName: CSS_CLASS_NAME,
		normalize: true,
		fontHeight: 300,
		sort: false,
		glyphContentTransformFn: legacyShapesToPaths,
		metadataProvider: (srcPath, callback) => {
			const metadata = byPath.get(path.resolve(srcPath));
			if (metadata) {
				callback(null, metadata);
			} else {
				callback(new Error(`Unexpected icon file ${srcPath}`));
			}
		},
	});

	fs.mkdirSync(distDir, { recursive: true });
	for (const format of FONT_FORMATS) {
		fs.writeFileSync(path.join(distDir, `${FONT_NAME}.${format}`), result[format]);
	}
	fs.writeFileSync(path.join(distDir, 'talend-icons-webfont.css'), result.template);
	console.log(`Generated ${icons.length} icons in ${path.relative(rootDir, distDir)}`);
}

main().catch(error => {
	console.error(error);
	process.exit(1);
});
