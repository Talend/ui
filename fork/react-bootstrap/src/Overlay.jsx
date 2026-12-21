import classNames from 'classnames';
import React, { cloneElement } from 'react';
import PropTypes from 'prop-types';
import { Overlay as BaseOverlay } from 'react-overlays';
import elementType from 'prop-types-extra/lib/elementType';

import Fade from './Fade';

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

class Overlay extends React.Component {
	render() {
		const { animation, children, ...props } = this.props;

		const transition = animation === true ? Fade : animation || null;
		const adaptedPlacement = popperProps =>
			popperProps['data-popper-placement']?.split('-')[0] || props.placement;

		return (
			<BaseOverlay {...props} transition={transition}>
				{({ props: popperProps }) => {
					const { ref: popperRef, ...elementProps } = popperProps;
					return cloneElement(children, {
						...elementProps,
						popperRef,
						placement: adaptedPlacement(popperProps),
						...(typeof children.type === 'string' && { ref: popperRef }),
						...(!transition && { className: classNames(children.props.className, 'in') }),
						style: { ...children.props.style, ...popperProps.style },
					});
				}}
			</BaseOverlay>
		);
	}
}

Overlay.propTypes = propTypes;
Overlay.defaultProps = defaultProps;

export default Overlay;
