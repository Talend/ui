import classNames from 'classnames';
import React, { cloneElement } from 'react';
import PropTypes from 'prop-types';
import ReactDOM from 'react-dom';
import { Overlay as BaseOverlay } from 'react-overlays';
import elementType from 'prop-types-extra/lib/elementType';

import Fade from './Fade';
import resolveElement from './utils/resolveElement';

const propTypes = {
	...BaseOverlay.propTypes,

	/**
	 * Set the visibility of the Overlay
	 */
	show: PropTypes.bool,
	/**
	 * Specify whether the overlay should trigger onHide when the user clicks outside the overlay
	 */
	rootClose: PropTypes.bool,
	/**
	 * A callback invoked by the overlay when it wishes to be hidden. Required if
	 * `rootClose` is specified.
	 */
	onHide: PropTypes.func,

	/**
	 * Use animation
	 */
	animation: PropTypes.oneOfType([PropTypes.bool, elementType]),

	/**
	 * Callback fired before the Overlay transitions in
	 */
	onEnter: PropTypes.func,

	/**
	 * Callback fired as the Overlay begins to transition in
	 */
	onEntering: PropTypes.func,

	/**
	 * Callback fired after the Overlay finishes transitioning in
	 */
	onEntered: PropTypes.func,

	/**
	 * Callback fired right before the Overlay transitions out
	 */
	onExit: PropTypes.func,

	/**
	 * Callback fired as the Overlay begins to transition out
	 */
	onExiting: PropTypes.func,

	/**
	 * Callback fired after the Overlay finishes transitioning out
	 */
	onExited: PropTypes.func,

	/**
	 * Sets the direction of the Overlay.
	 */
	placement: PropTypes.oneOf(['top', 'right', 'bottom', 'left']),
};

const defaultProps = {
	animation: Fade,
	rootClose: false,
	show: false,
	placement: 'right',
};

// Bootstrap offsets overlays with negative top/left margins, which only apply when the overlay is
// anchored by its top left corner. Adaptive mode would anchor it by `bottom` or `right` instead.
const defaultPopperConfig = {
	modifiers: [{ name: 'computeStyles', options: { adaptive: false } }],
};

/**
 * Keep the arrow pointed at the target when the overlay is shifted to stay in its container.
 */
function getArrowOffset(placement, state) {
	const offsets = state?.modifiersData.popperOffsets;
	if (!offsets) {
		return {};
	}
	const { reference, popper } = state.rects;
	if (placement === 'top' || placement === 'bottom') {
		return popper.width ? { arrowOffsetLeft: reference.x + reference.width / 2 - offsets.x } : {};
	}
	return popper.height ? { arrowOffsetTop: reference.y + reference.height / 2 - offsets.y } : {};
}

/**
 * Give popper the DOM node of any overlay element, whether or not it forwards refs.
 */
class OverlayContent extends React.Component {
	componentDidMount() {
		this.props.popperRef(ReactDOM.findDOMNode(this));
	}

	componentDidUpdate() {
		this.props.popperRef(ReactDOM.findDOMNode(this));
	}

	componentWillUnmount() {
		this.props.popperRef(null);
	}

	render() {
		const { popperRef, overlay, className, style, ...props } = this.props;

		return cloneElement(overlay, {
			...props,
			className: classNames(className, overlay.props.className),
			style: { ...overlay.props.style, ...style },
		});
	}
}

OverlayContent.propTypes = {
	className: PropTypes.string,
	overlay: PropTypes.element.isRequired,
	popperRef: PropTypes.func.isRequired,
	style: PropTypes.object,
};

class Overlay extends React.Component {
	render() {
		const { animation, children, container, target, ...props } = this.props;

		const transition = animation === true ? Fade : animation || null;

		return (
			<BaseOverlay
				popperConfig={defaultPopperConfig}
				{...props}
				container={container ? () => resolveElement(container) : undefined}
				target={() => resolveElement(target)}
				transition={transition}
			>
				{({ props: { ref, ...popperProps }, placement: popperPlacement, state }) => {
					const placement = popperPlacement.split('-')[0];

					return (
						<OverlayContent
							{...popperProps}
							{...(typeof children.type !== 'string' && getArrowOffset(placement, state))}
							className={transition ? undefined : 'in'}
							overlay={children}
							placement={placement}
							popperRef={ref}
						/>
					);
				}}
			</BaseOverlay>
		);
	}
}

Overlay.propTypes = propTypes;
Overlay.defaultProps = defaultProps;

export default Overlay;
