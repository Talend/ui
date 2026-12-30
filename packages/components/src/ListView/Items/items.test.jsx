/* eslint-disable react/display-name */
import { screen, render } from '@testing-library/react';
import { vi } from 'vitest';
import { ItemsComponent } from './Items.component';

const { autoSizerDimensions } = vi.hoisted(() => ({
	autoSizerDimensions: { height: 30, width: 30 },
}));

vi.mock('react-virtualized-auto-sizer', () => ({
	AutoSizer: props => <div id="autoSizer">{props.renderProp(autoSizerDimensions)}</div>, // eslint-disable-line react/prop-types
}));

vi.mock('react-virtualized', async () => {
	const mod = await vi.importActual('react-virtualized');
	return {
		...mod,
	};
});

describe('Items', () => {
	beforeEach(() => {
		autoSizerDimensions.height = 30;
		autoSizerDimensions.width = 30;
	});

	const props = {
		items: [
			{ label: 'Lorem ipsum dolor sit amet 0' },
			{ label: 'Lorem ipsum dolor sit amet 1', checked: true },
			{ label: 'Lorem ipsum dolor sit amet 2' },
		],
		dataTest: 'item',
		getItemHeight: () => 42,
	};

	const propsNested = {
		items: [
			{ label: 'Lorem ipsum dolor default' },
			{ label: 'Lorem ipsum dolor Parent', checked: true, children: props.items },
		],
		dataTest: 'item',
		getItemHeight: () => 42,
	};

	it('should render', () => {
		// when
		const { container } = render(<ItemsComponent {...props} />);

		// then
		expect(container.firstChild).toMatchSnapshot();
	});

	it('should wait for AutoSizer to measure before rendering the list', () => {
		autoSizerDimensions.height = undefined;
		render(<ItemsComponent {...props} />);

		expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
	});

	it('should render with provided id', () => {
		// when
		render(<ItemsComponent {...props} id="my-widget" />);

		// then
		expect(screen.getByTestId('item-0')).toHaveAttribute('id', 'my-widget-1-item');
	});

	it('should render without toggleAll checkbox', () => {
		// when
		render(<ItemsComponent {...props} showToggleAll={false} />);

		// then
		expect(screen.queryByText('Select all')).not.toBeInTheDocument();
	});

	it('should render with nested items', () => {
		// when
		render(<ItemsComponent {...propsNested} />);

		// then
		expect(screen.getByText('Lorem ipsum dolor default')).toBeInTheDocument();
		expect(screen.getByText('Lorem ipsum dolor Parent')).toBeInTheDocument();
	});
});
