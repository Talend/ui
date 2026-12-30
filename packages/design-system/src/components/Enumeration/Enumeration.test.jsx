import { axe } from 'jest-axe';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { Enumeration } from './Enumeration.component';

const { autoSizerWidth, scrollToRow } = vi.hoisted(() => ({
	autoSizerWidth: { value: 100 },
	scrollToRow: vi.fn(),
}));

vi.mock('./EnumerationHeader/EnumerationHeader.component', () => ({
	EnumerationHeader: ({ onCreate }) => (
		<button onClick={() => onCreate('created')}>Create item</button>
	),
}));

vi.mock('react-virtualized-auto-sizer', () => ({
	AutoSizer: ({ renderProp }) => renderProp({ width: autoSizerWidth.value }),
}));

vi.mock('react-virtualized', async () => {
	const actual = await vi.importActual('react-virtualized');
	const React = await vi.importActual('react');

	return {
		...actual,
		InfiniteLoader: ({ children }) => children({ onRowsRendered: vi.fn(), registerChild: vi.fn() }),
		List: React.forwardRef((_props, ref) => {
			React.useImperativeHandle(ref, () => ({ scrollToRow }));
			return <div data-testid="enumeration-list" />;
		}),
	};
});

describe('Enumeration', () => {
	beforeEach(() => {
		autoSizerWidth.value = 100;
		scrollToRow.mockClear();
	});

	const renderEnumeration = () =>
		render(
			<Enumeration
				id="enumeration"
				items={['existing']}
				loadMoreRows={vi.fn().mockResolvedValue(undefined)}
				onChange={vi.fn()}
				title="Items"
			/>,
		);

	it('waits for AutoSizer to measure the width', () => {
		autoSizerWidth.value = undefined;
		renderEnumeration();

		expect(screen.queryByTestId('enumeration-list')).not.toBeInTheDocument();
	});

	it('scrolls to the first row after creating an item', async () => {
		const user = userEvent.setup();
		const { container } = renderEnumeration();

		expect(await axe(container)).toHaveNoViolations();
		await user.click(screen.getByRole('button', { name: 'Create item' }));
		await waitFor(() => expect(scrollToRow).toHaveBeenCalledWith({ index: 0 }));
	});
});
