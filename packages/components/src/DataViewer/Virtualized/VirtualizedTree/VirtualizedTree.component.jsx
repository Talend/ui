import { Component } from 'react';
import { AutoSizer } from 'react-virtualized-auto-sizer';
import { CellMeasurerCache, List } from 'react-virtualized';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import TreeCellMeasurer from '../TreeCellMeasurer';
import theme from './VirtualizedTree.module.css';

const DEFAULT_HEIGHT = 40;

/**
 * Help to use react-virtualized.
 */
export default class VirtualizedTree extends Component {
	static propTypes = {
		cellRenderer: PropTypes.func.isRequired,
		className: PropTypes.string,
		onVerticalScroll: PropTypes.func,
		rowCount: PropTypes.number,
		cellMeasurerClassName: PropTypes.string,
		disableHeight: PropTypes.bool,
	};

	lazyLoadingCallBack = ({ startIndex, stopIndex }) => {
		if (this.props.onVerticalScroll) {
			this.props.onVerticalScroll(
				{},
				{ firstDisplayedRowIndex: startIndex, lastDisplayedRowIndex: stopIndex },
			);
		}
	};

	renderTreeCellMeasurer = args => (
		<TreeCellMeasurer
			{...args}
			className={this.props.cellMeasurerClassName}
			cellRenderer={this.props.cellRenderer}
		/>
	);

	render() {
		const cache = new CellMeasurerCache({
			fixedWidth: true,
			defaultHeight: DEFAULT_HEIGHT,
		});
		return (
			<div
				className={classNames(
					theme['tc-virtualized-tree'],
					'tc-virtualized-tree',
					this.props.className,
				)}
			>
				<AutoSizer
					renderProp={({ height, width }) => {
						if (width === undefined || (!this.props.disableHeight && height === undefined)) {
							return null;
						}
						return (
							<List
								{...this.props}
								cache={cache}
								deferredMeasurementCache={cache}
								height={this.props.disableHeight ? 0 : height}
								onRowsRendered={this.lazyLoadingCallBack}
								rowCount={this.props.rowCount}
								rowHeight={cache.rowHeight}
								rowRenderer={this.renderTreeCellMeasurer}
								width={width}
							/>
						);
					}}
				/>
			</div>
		);
	}
}
