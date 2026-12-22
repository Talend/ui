import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

describe('tar dependency', () => {
	it('should not resolve tar 7 in the lockfile', () => {
		expect(read('pnpm-lock.yaml')).not.toMatch(/\btar@7\./);
	});

	it('should resolve tar 8 in the lockfile', () => {
		expect(read('pnpm-lock.yaml')).toMatch(/^ {2}tar@8\.\d+\.\d+:/m);
	});

	it('should not resolve the native font toolchain that pulled tar 7', () => {
		const lockfile = read('pnpm-lock.yaml');
		for (const name of ['node-gyp', 'ttf2woff2', 'fantasticon']) {
			expect(lockfile).not.toMatch(new RegExp(`^ {2}${name}@`, 'm'));
		}
	});

	it('should pin node >= 24.14 required by webfont', () => {
		const [, major, minor] = read('.tool-versions').match(/^nodejs (\d+)\.(\d+)/m);
		expect(Number(major) > 24 || (Number(major) === 24 && Number(minor) >= 14)).toBe(true);
	});
});
