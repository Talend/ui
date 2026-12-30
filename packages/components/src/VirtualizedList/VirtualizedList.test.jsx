import { screen, render } from '@testing-library/react';
import { vi } from 'vitest';
import VirtualizedList from '.';
import collection from './collection';

const { TABLE } = VirtualizedList.LIST_TYPES;
const { autoSizerDimensions } = vi.hoisted(() => ({
	autoSizerDimensions: { height: 100, width: 100 },
}));

const contentFields = [
	<VirtualizedList.Content
		key="id"
		label="Id"
		dataKey="id"
		width={50}
		flexShrink={0}
		flexGrow={0}
	/>,
	<VirtualizedList.Content
		key="name"
		label="Name"
		dataKey="name"
		width={350}
		flexShrink={0}
		flexGrow={0}
	/>,
	<VirtualizedList.Content
		key="description"
		label="Description"
		dataKey="description"
		width={350}
		flexShrink={0}
		flexGrow={0}
	/>,
];

vi.mock('react-virtualized-auto-sizer', () => ({
	// eslint-disable-next-line react/prop-types
	AutoSizer: ({ renderProp }) => (
		<div data-testid="AutoSizer">{renderProp(autoSizerDimensions)}</div>
	),
}));

vi.mock('react-virtualized', async () => {
	const mod = await vi.importActual('react-virtualized');
	return mod;
});

describe('VirtualizedList', () => {
	beforeEach(() => {
		autoSizerDimensions.height = 100;
		autoSizerDimensions.width = 100;
	});

	it('should render', () => {
		// when
		const { container } = render(
			<VirtualizedList
				collection={collection}
				height={600}
				width={1024}
				id="my-list-id"
				isSelected={jest.fn()}
				rowHeight={50}
				selectionToggle={jest.fn()}
				sort={jest.fn()}
				sortBy="name"
				sortDirection="DESC"
				type={TABLE}
			>
				{contentFields}
			</VirtualizedList>,
		);

		// then
		expect(container.firstChild).toMatchSnapshot();
	});
	it('should use AutoSizer', () => {
		// when
		render(
			<VirtualizedList
				collection={collection}
				height={600}
				width={1024}
				id="my-list-id"
				isSelected={jest.fn()}
				rowHeight={50}
				selectionToggle={jest.fn()}
				sort={jest.fn()}
				sortBy="name"
				sortDirection="DESC"
				type={TABLE}
			>
				{contentFields}
			</VirtualizedList>,
		);

		// then
		expect(screen.getByTestId('AutoSizer')).toBeInTheDocument();
	});

	it('should wait for AutoSizer to measure the width before rendering the list', () => {
		autoSizerDimensions.width = undefined;
		const { container } = render(
			<VirtualizedList
				collection={collection}
				height={600}
				width={1024}
				id="my-list-id"
				isSelected={jest.fn()}
				rowHeight={50}
				selectionToggle={jest.fn()}
				sort={jest.fn()}
				sortBy="name"
				sortDirection="DESC"
				type={TABLE}
			>
				{contentFields}
			</VirtualizedList>,
		);

		expect(container.querySelector('.tc-list-table')).not.toBeInTheDocument();
	});

	it('should render CircularProgress', () => {
		// given
		render(
			<VirtualizedList
				inProgress
				collection={collection}
				height={600}
				id="my-list-id"
				isActive={jest.fn()}
				isSelected={jest.fn()}
				onRowClick={jest.fn()}
				onRowDoubleClick={jest.fn()}
				rowHeight={50}
				selectionToggle={jest.fn()}
				sort={jest.fn()}
				sortBy="name"
				sortDirection="DESC"
				type={TABLE}
			>
				{contentFields}
			</VirtualizedList>,
		);
		// then
		expect(screen.getByTestId('circular-progress')).toBeVisible();
	});
});
