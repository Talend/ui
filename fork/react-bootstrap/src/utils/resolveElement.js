import ReactDOM from 'react-dom';

/**
 * Resolve a DOM node, a ref, a mounted component instance, or a function returning any of those,
 * to a DOM node. react-overlays v5 no longer accepts component instances.
 */
export default function resolveElement(value) {
	let resolved = typeof value === 'function' ? value() : value;
	if (resolved && !resolved.nodeType && 'current' in resolved) {
		resolved = resolved.current;
	}
	if (!resolved || resolved.nodeType) {
		return resolved || null;
	}
	return ReactDOM.findDOMNode(resolved);
}
