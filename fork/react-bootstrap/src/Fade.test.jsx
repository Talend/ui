import React from 'react';
import { act, render, screen } from '@testing-library/react';

import Fade from './Fade';

describe('Fade', () => {
	// eslint-disable-next-line react/prop-types
	const Component = ({ children, ...props }) => (
		<Fade {...props}>
			<div>{children}</div>
		</Fade>
	);

	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it('Should default to hidden', () => {
		render(<Component>Panel content</Component>);

		expect(screen.getByText('Panel content')).toHaveAttribute('class', 'fade');
	});

	it('Should add "in" class when entering', () => {
		const onEntering = vi.fn();
		const onEntered = vi.fn();
		const props = { onEntering, onEntered };
		const { rerender } = render(<Component {...props}>Panel content</Component>);

		rerender(
			<Component {...props} in>
				Panel content
			</Component>,
		);

		const node = screen.getByText('Panel content');
		expect(node).toHaveAttribute('class', 'fade in');
		expect(onEntering).toHaveBeenCalledWith(node, false);
		expect(onEntered).not.toHaveBeenCalled();

		act(() => vi.advanceTimersByTime(300));

		expect(node).toHaveAttribute('class', 'fade in');
		expect(onEntered).toHaveBeenCalledWith(node, false);
	});

	it('Should remove "in" class when exiting', () => {
		const onExiting = vi.fn();
		const onExited = vi.fn();
		const props = { onExiting, onExited };
		const { rerender } = render(
			<Component {...props} in>
				Panel content
			</Component>,
		);
		const node = screen.getByText('Panel content');
		expect(node).toHaveAttribute('class', 'fade in');

		rerender(<Component {...props}>Panel content</Component>);

		expect(node).toHaveAttribute('class', 'fade');
		expect(onExiting).toHaveBeenCalledWith(node);
		expect(onExited).not.toHaveBeenCalled();

		act(() => vi.advanceTimersByTime(300));

		expect(onExited).toHaveBeenCalledWith(node);
	});

	it('Should mount on enter and unmount once faded out', () => {
		const props = { mountOnEnter: true, unmountOnExit: true };
		const { rerender } = render(<Component {...props}>Panel content</Component>);
		expect(screen.queryByText('Panel content')).not.toBeInTheDocument();

		rerender(
			<Component {...props} in>
				Panel content
			</Component>,
		);
		expect(screen.getByText('Panel content')).toHaveAttribute('class', 'fade in');
		act(() => vi.advanceTimersByTime(300));

		rerender(<Component {...props}>Panel content</Component>);
		expect(screen.getByText('Panel content')).toHaveAttribute('class', 'fade');
		act(() => vi.advanceTimersByTime(300));

		expect(screen.queryByText('Panel content')).not.toBeInTheDocument();
	});
});
