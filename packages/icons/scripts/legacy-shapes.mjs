/**
 * Keep the contour direction of basic shapes identical to the one produced by the previous
 * generator (fantasticon / svgicons2svgfont 15).
 *
 * svgicons2svgfont 16 converts <circle> and <rect> with svg-pathdata, which draws them in the
 * opposite direction. The multi-colour icons (`*-positive`, `*-favicon`, ...) are a disc plus a
 * foreground path, and the glyph relies on the foreground winding against the disc (non-zero
 * fill) to be cut out of it. With the new direction the cut-out disappears and the icon renders
 * as a plain disc. So circles and rects are rewritten as paths with the legacy formulas.
 */
const GEOMETRY_ATTRIBUTES = ['cx', 'cy', 'r', 'rx', 'ry', 'x', 'y', 'width', 'height'];

function readNumber(attributes, name) {
	const match = attributes.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`));
	return match ? parseFloat(match[1]) : undefined;
}

function withoutGeometry(attributes) {
	return GEOMETRY_ATTRIBUTES.reduce(
		(acc, name) => acc.replace(new RegExp(`\\s${name}="[^"]*"`, 'g'), ''),
		attributes,
	).replace(/\/\s*$/, '');
}

function circleToPath(attributes) {
	const cx = readNumber(attributes, 'cx') || 0;
	const cy = readNumber(attributes, 'cy') || 0;
	const rx = readNumber(attributes, 'rx') ?? readNumber(attributes, 'r');
	const ry = readNumber(attributes, 'ry') ?? readNumber(attributes, 'r');
	return `M${cx - rx},${cy}A${rx},${ry} 0,0,0 ${cx + rx},${cy}A${rx},${ry} 0,0,0 ${cx - rx},${cy}`;
}

function rectToPath(attributes) {
	const x = readNumber(attributes, 'x') ?? 0;
	const y = readNumber(attributes, 'y') ?? 0;
	const width = readNumber(attributes, 'width') ?? 0;
	const height = readNumber(attributes, 'height') ?? 0;
	const rx = readNumber(attributes, 'rx') ?? readNumber(attributes, 'ry') ?? 0;
	const ry = readNumber(attributes, 'ry') ?? rx;
	const round = (dx, dy) => (rx || ry ? `a ${rx} ${ry} 0 0 1 ${dx} ${dy}` : '');
	return (
		`M${x + rx} ${y}` +
		`h${width - rx * 2}` +
		round(rx, ry) +
		`v${height - ry * 2}` +
		round(rx * -1, ry) +
		`h${(width - rx * 2) * -1}` +
		round(rx * -1, ry * -1) +
		`v${(height - ry * 2) * -1}` +
		round(rx, ry * -1) +
		'z'
	);
}

export function legacyShapesToPaths({ contents }) {
	return contents
		.replace(/<circle\b([^>]*)>/g, (_, attributes) => {
			return `<path${withoutGeometry(attributes)} d="${circleToPath(attributes)}"/>`;
		})
		.replace(/<rect\b([^>]*)>/g, (_, attributes) => {
			return `<path${withoutGeometry(attributes)} d="${rectToPath(attributes)}"/>`;
		});
}
