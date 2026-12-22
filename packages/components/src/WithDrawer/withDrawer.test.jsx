import { act, screen, render } from '@testing-library/react';
import WithDrawer from './WithDrawer.component';
import Drawer from '../Drawer';

describe('WithDrawer', () => {
	it('should render', () => {
		const drawer = <Drawer title="drawerTitle">test</Drawer>;
		const { container } = render(
			<WithDrawer drawers={[drawer]}>
				<div data-testid="Children" />
			</WithDrawer>,
		);
		// transition
		expect(screen.getByRole('dialog').parentElement).toHaveStyle(
			'transition: transform 350ms ease-in-out; transform: translateX(0%);',
		);
		expect(container.firstChild).toMatchSnapshot();
	});

	it('should desactivate transition from Drawer props', () => {
		// note: here we don't use a component because react doesn t create
		// an object with props in real rendering
		let drawer = (
			<Drawer title="drawerTitle" withTransition={false}>
				test
			</Drawer>
		);
		render(
			<WithDrawer drawers={[drawer]}>
				<div data-testid="Children" />
			</WithDrawer>,
		);
		expect(screen.getByRole('dialog').parentElement).toHaveStyle(
			'transition: transform 0ms ease-in-out; transform: translateX(0%);',
		);
	});

	it('should keep a removed drawer until its exit transition is done', () => {
		jest.useFakeTimers();
		try {
			const drawer = (
				<Drawer title="drawerTitle" route={{ path: '/drawer', state: { withTransition: true } }}>
					test
				</Drawer>
			);
			const { rerender } = render(<WithDrawer drawers={[drawer]} />);
			act(() => jest.advanceTimersByTime(500));

			rerender(<WithDrawer drawers={[]} />);
			expect(screen.getByRole('dialog').parentElement).toHaveStyle('transform: translateX(100%)');

			act(() => jest.advanceTimersByTime(500));
			expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		} finally {
			jest.useRealTimers();
		}
	});
});
