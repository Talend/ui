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

	it('should override tar to ^8 and node-gyp to ^13', () => {
		const workspace = read('pnpm-workspace.yaml');
		expect(workspace).toMatch(/^ {2}tar: \^8\.\d+\.\d+$/m);
		expect(workspace).toMatch(/^ {2}node-gyp: \^13\.\d+\.\d+$/m);
	});

	it('should pin node >= 24.15 required by node-gyp 13', () => {
		const [, major, minor] = read('.tool-versions').match(/^nodejs (\d+)\.(\d+)/m);
		expect(Number(major) > 24 || (Number(major) === 24 && Number(minor) >= 15)).toBe(true);
	});
});
