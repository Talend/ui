import { render, screen } from '@testing-library/react';

import VirtualizedTree from './VirtualizedTree.component';
const { autoSizerDimensions } = vi.hoisted(() => ({
	autoSizerDimensions: { height: 100, width: 100 },
}));

// eslint-disable-next-line react/display-name
vi.mock('../TreeCellMeasurer', () => ({
	default: props => (
		<div data-testid="TreeCellMeasurer" data-props={JSON.stringify(props)}>
			props.cellRenderer()
		</div>
	),
}));

vi.mock('react-virtualized-auto-sizer', () => ({
	// eslint-disable-next-line react/prop-types
	AutoSizer: ({ renderProp }) => (
		<div data-testid="AutoSizer">{renderProp(autoSizerDimensions)}</div>
	),
}));

vi.mock('react-virtualized', async () => {
	const mod = await vi.importActual('react-virtualized');
	return {
		...mod,
		List: props => <div data-testid="List" data-props={JSON.stringify(props, null, 2)} />,
	};
});

describe('VirtualizedTree', () => {
	beforeEach(() => {
		autoSizerDimensions.height = 100;
		autoSizerDimensions.width = 100;
	});

	it('should render the autosize from react virtualized', () => {
		const cellRenderer = () => <div>MyCellRenderer</div>;
		render(<VirtualizedTree rowCount={10} cellRenderer={cellRenderer} disableHeight />);
		expect(screen.getByTestId('AutoSizer')).toBeVisible();
		expect(screen.getByTestId('List')).toBeVisible();
		expect(JSON.parse(screen.getByTestId('List').dataset.props)).toMatchSnapshot();
	});

	it('should wait for a measured height when height is not disabled', () => {
		autoSizerDimensions.height = undefined;
		const cellRenderer = () => <div>MyCellRenderer</div>;
		render(<VirtualizedTree rowCount={10} cellRenderer={cellRenderer} />);

		expect(screen.queryByTestId('List')).not.toBeInTheDocument();
	});

	it('should keep rendering with disableHeight before height is measured', () => {
		autoSizerDimensions.height = undefined;
		const cellRenderer = () => <div>MyCellRenderer</div>;
		render(<VirtualizedTree rowCount={10} cellRenderer={cellRenderer} disableHeight />);

		expect(JSON.parse(screen.getByTestId('List').dataset.props).height).toBe(0);
	});
});
