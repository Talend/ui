import { forwardRef } from 'react';
import PropTypes from 'prop-types';
import { List as VirtualizedList } from 'react-virtualized';

import getRowSelectionRenderer from '../RowSelection';

import theme from './ListGrid.module.css';
import { decorateRowClick, decorateRowDoubleClick } from '../event/rowclick';

/**
 * List renderer that accepts a custom row renderer.
 * The row renderer will create a row element for each collection item.
 */
function ListGrid(props, ref) {
	const {
		collection,
		isActive,
		isSelected,
		getRowState,
		onRowClick,
		onRowDoubleClick,
		rowRenderer,
		rowCount,
		...restProps
	} = props;
	const rowGetter = index => collection[index] || {};
	const onRowClickCallback = decorateRowClick(onRowClick);
	const onRowDoubleClickCallback = decorateRowDoubleClick(onRowDoubleClick);

	let enhancedRowRenderer = rowRenderer;
	if (isActive || isSelected || getRowState) {
		enhancedRowRenderer = getRowSelectionRenderer(rowRenderer, {
			isActive,
			isSelected,
			getRowState,
			getRowData: ({ index }) => collection[index],
		});
	}
	const rowRendererWithLegacyParent = rowProps => {
		// v10 passes an imperative API; preserve the legacy row-renderer parent props.
		const parent = Object.create(rowProps.parent);
		parent.props = {
			...restProps,
			collection,
			onRowClick: onRowClickCallback,
			onRowDoubleClick: onRowDoubleClickCallback,
			rowCount: rowCount || collection.length,
			rowGetter,
		};
		return enhancedRowRenderer({ ...rowProps, parent });
	};

	return (
		<VirtualizedList
			ref={ref}
			className={`tc-list-list ${theme['tc-list-list']}`}
			collection={collection}
			overscanRowCount={10}
			onRowClick={onRowClickCallback}
			onRowDoubleClick={onRowDoubleClickCallback}
			rowCount={rowCount || collection.length}
			rowRenderer={rowRendererWithLegacyParent}
			rowGetter={rowGetter}
			role="group"
			aria-label="list"
			containerRole="list"
			{...restProps}
		/>
	);
}

const ForwardedListGrid = forwardRef(ListGrid);
ForwardedListGrid.displayName = 'VirtualizedList(ListGrid)';
ForwardedListGrid.propTypes = {
	children: PropTypes.arrayOf(PropTypes.element),
	collection: PropTypes.arrayOf(PropTypes.object),
	height: PropTypes.number,
	id: PropTypes.string,
	isActive: PropTypes.func,
	isSelected: PropTypes.func,
	getRowState: PropTypes.func,
	noRowsRenderer: PropTypes.func,
	onRowClick: PropTypes.func,
	onRowDoubleClick: PropTypes.func,
	rowCount: PropTypes.number,
	rowHeight: PropTypes.number,
	rowRenderer: PropTypes.func,
	width: PropTypes.number,
};

ForwardedListGrid.defaultProps = {
	rowHeight: 170,
};

export default ForwardedListGrid;
