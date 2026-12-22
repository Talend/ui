import { fireEvent, render, screen } from '@testing-library/react';

import CarouselItem from './CarouselItem';

describe('<CarouselItem>', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	function renderAnimatedOut() {
		const onAnimateOutEnd = vi.fn();
		const getItem = active => (
			<CarouselItem
				active={active}
				index={2}
				onAnimateOutEnd={onAnimateOutEnd}
				style={{ transitionDuration: '0.6s' }}
				data-testid="item"
			>
				<span>content</span>
			</CarouselItem>
		);
		const { rerender, unmount } = render(getItem(true));
		rerender(getItem(false));
		return { onAnimateOutEnd, unmount };
	}

	it('should call onAnimateOutEnd only once', () => {
		const { onAnimateOutEnd } = renderAnimatedOut();

		fireEvent.transitionEnd(screen.getByTestId('item'));
		fireEvent.transitionEnd(screen.getByTestId('item'));
		vi.runAllTimers();

		expect(onAnimateOutEnd).toHaveBeenCalledTimes(1);
		expect(onAnimateOutEnd).toHaveBeenCalledWith(2);
	});

	it('should ignore transitions bubbling from its content', () => {
		const { onAnimateOutEnd } = renderAnimatedOut();

		fireEvent.transitionEnd(screen.getByText('content'));

		expect(onAnimateOutEnd).not.toHaveBeenCalled();
	});

	it('should fall back on a timer that does not cut the animation', () => {
		const { onAnimateOutEnd } = renderAnimatedOut();

		vi.advanceTimersByTime(620);
		expect(onAnimateOutEnd).not.toHaveBeenCalled();

		vi.runAllTimers();
		expect(onAnimateOutEnd).toHaveBeenCalledTimes(1);
	});

	it('should not call onAnimateOutEnd once unmounted', () => {
		const { onAnimateOutEnd, unmount } = renderAnimatedOut();

		unmount();
		vi.runAllTimers();

		expect(onAnimateOutEnd).not.toHaveBeenCalled();
	});
});
