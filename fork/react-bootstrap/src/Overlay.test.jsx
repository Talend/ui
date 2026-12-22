import { render, screen, waitFor } from '@testing-library/react';
import React from 'react';

import Overlay from './Overlay';
import Popover from './Popover';
import Tooltip from './Tooltip';

describe('<Overlay>', () => {
	it('uses the v5 render-prop API and preserves placement behavior', async () => {
		const container = document.createElement('div');
		const target = document.createElement('button');
		document.body.append(container, target);

		render(
			<Overlay
				show
				animation={false}
				container={container}
				target={() => target}
				placement="bottom"
			>
				<div data-testid="overlay-content">Overlay content</div>
			</Overlay>,
		);

		await waitFor(() => {
			expect(screen.getByTestId('overlay-content')).toHaveAttribute(
				'data-popper-placement',
				'bottom',
			);
		});
	});

	const FunctionOverlay = ({ className, id, style }) => (
		<div role="tooltip" className={className} id={id} style={style} />
	);

	it.each([
		['Tooltip', Tooltip],
		['Popover', Popover],
		['a function component', FunctionOverlay],
	])('positions %s', async (_, Component) => {
		const target = document.createElement('button');
		document.body.append(target);

		render(
			<Overlay show target={target} placement="top">
				<Component id="overlay">content</Component>
			</Overlay>,
		);

		// react-overlays keeps the overlay transparent until popper has positioned it
		const overlay = document.getElementById('overlay');
		await waitFor(() => expect(overlay.style.opacity).toBe(''));
		expect(overlay.style.transform).not.toBe('');
		expect(overlay).toHaveClass('fade', 'in');
		target.remove();
	});

	it('accepts component instances as container and target', async () => {
		class Parent extends React.Component {
			render() {
				return (
					<section data-testid="parent">
						<Overlay show container={this} target={this}>
							<Tooltip id="overlay">content</Tooltip>
						</Overlay>
					</section>
				);
			}
		}

		render(<Parent />);

		const overlay = await screen.findByText('content');
		expect(screen.getByTestId('parent')).toContainElement(overlay);
	});

	it('keeps the arrow pointed at the target when the overlay is shifted', async () => {
		const rect = (x, y, width, height) => ({
			x,
			y,
			width,
			height,
			left: x,
			top: y,
			right: x + width,
			bottom: y + height,
		});
		const target = document.createElement('button');
		document.body.append(target);
		target.getBoundingClientRect = () => rect(0, 100, 20, 20);
		vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(1000);
		vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(1000);
		vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(200);
		vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(50);

		render(
			<Overlay show target={target} placement="bottom">
				<Popover id="overlay">content</Popover>
			</Overlay>,
		);

		// target center is at 10px, overlay is kept at 5px from the left edge
		const arrow = document.querySelector('#overlay .arrow');
		await waitFor(() => expect(arrow.style.left).toBe('5px'));

		vi.restoreAllMocks();
		target.remove();
	});
});
