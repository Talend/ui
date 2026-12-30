import { Children, useEffect, useRef, useState } from 'react';
import { AutoSizer } from 'react-virtualized-auto-sizer';
import get from 'lodash/get';
import { listTypes, SELECTION_MODE } from './utils/constants';
import Loader from '../Loader';
import RendererSelector from './RendererSelector.component';
import propTypes from './PropTypes';
import { insertSelectionConfiguration, toColumns } from './utils/tablerow';
import { resizeColumns, extractResizableProps } from './utils/resizable';
import theme from './VirtualizedList.module.css';
import tableTheme from './ListTable/ListTable.module.css';

import { virtualizedListContext } from './virtualizedListContext';

const { LARGE } = listTypes;

/**
 * Composable List based on react-virtualized
 */
function VirtualizedList(props) {
	const {
		children,
		collection,
		defaultHeight,
		disableHeader,
		noRowsRenderer,
		id,
		isActive,
		isSelected,
		getRowState,
		inProgress,
		isToggleAllDisabled,
		onRowClick,
		onRowDoubleClick,
		onRowsRendered,
		onScroll,
		onToggleAll,
		registerChild,
		rowHeight,
		rowRenderers,
		scrollToIndex,
		scrollToAlignment,
		selectionToggle,
		selectionMode,
		sort,
		sortBy,
		sortDirection,
		rowCount,
		type,
		widthsOfColumns,
		setWidthsOfColumns,
		headerAction,
		headerHeight,
		disableHeight = false,
	} = props;
	const columnDefinitionsWithSelection = insertSelectionConfiguration({
		children,
		collection,
		isSelected,
		isToggleAllDisabled,
		onToggleAll,
		selectionToggle,
		getRowState,
		selectionMode,
	});
	const [widthsOfColumnsState, setWidthsOfColumnsState] = useState();
	const rendererSelectorRef = useRef();

	const setWidths = setWidthsOfColumns || setWidthsOfColumnsState;
	const columnsWidths = widthsOfColumns || widthsOfColumnsState;

	// Settings the data for resizable columns only at mount.
	useEffect(() => {
		setWidths(extractResizableProps(Children.toArray(children)));
	}, []);

	const resizeColumn = (dataKey, deltaX) => {
		const listWidth = get(rendererSelectorRef, 'current.props.width', 0);
		setWidths(resizeColumns(deltaX, columnsWidths, listWidth, dataKey));
	};

	const columnDefinitions = toColumns({
		id,
		theme: tableTheme,
		children: columnDefinitionsWithSelection,
		columnsWidths,
		getRowState,
	});

	if (type === LARGE && inProgress) {
		return <Loader id={id && `${id}-loader`} className={theme['tc-list-progress']} />;
	}

	return (
		<virtualizedListContext.Provider value={{ resizeColumn }}>
			<AutoSizer
				renderProp={({ height, width }) => {
					if (width === undefined) {
						return null;
					}
					return (
						<RendererSelector
							ref={rendererSelectorRef}
							collection={collection}
							noRowsRenderer={noRowsRenderer}
							height={disableHeight ? defaultHeight : height || defaultHeight}
							id={id}
							isActive={isActive}
							isSelected={isSelected}
							getRowState={getRowState}
							onRowClick={onRowClick}
							onRowDoubleClick={onRowDoubleClick}
							onScroll={onScroll}
							rowHeight={rowHeight}
							sort={sort}
							sortBy={sortBy}
							sortDirection={sortDirection}
							type={type}
							width={width}
							disableHeader={disableHeader}
							inProgress={inProgress}
							rowRenderers={rowRenderers}
							rowCount={rowCount}
							onRowsRendered={onRowsRendered}
							registerChild={registerChild}
							scrollToIndex={scrollToIndex}
							scrollToAlignment={scrollToAlignment}
							headerAction={headerAction}
							headerHeight={headerHeight}
						>
							{columnDefinitions}
						</RendererSelector>
					);
				}}
			/>
		</virtualizedListContext.Provider>
	);
}

VirtualizedList.displayName = 'VirtualizedList';
VirtualizedList.propTypes = propTypes;
VirtualizedList.defaultProps = {
	defaultHeight: 250,
	selectionMode: SELECTION_MODE.MULTI,
};

export default VirtualizedList;
