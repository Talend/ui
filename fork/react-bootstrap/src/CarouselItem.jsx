import classNames from 'classnames';
import React from 'react';
import PropTypes from 'prop-types';
import ReactDOM from 'react-dom';
import transitionEnd from 'dom-helpers/transitionEnd';

// The slide starts 20ms after the listener is set, so the fallback that emulates a missing
// `transitionend` must leave enough margin not to cut the animation.
const TRANSITION_END_PADDING = 150;

const propTypes = {
	direction: PropTypes.oneOf(['prev', 'next']),
	onAnimateOutEnd: PropTypes.func,
	active: PropTypes.bool,
	animateIn: PropTypes.bool,
	animateOut: PropTypes.bool,
	index: PropTypes.number,
};

const defaultProps = {
	active: false,
	animateIn: false,
	animateOut: false,
};

class CarouselItem extends React.Component {
	constructor(props, context) {
		super(props, context);

		this.handleAnimateOutEnd = this.handleAnimateOutEnd.bind(this);

		this.state = {
			direction: null,
		};

		this.isUnmounted = false;
	}

	componentDidUpdate(prevProps) {
		// eslint-disable-line
		if (this.props.active !== prevProps.active) {
			this.setState({ direction: null });
		}
	}

	componentDidUpdate(prevProps) {
		const { active } = this.props;
		const prevActive = prevProps.active;

		if (!active && prevActive) {
			this.listenAnimateOutEnd();
		}

		if (active !== prevActive) {
			setTimeout(() => this.startAnimation(), 20);
		}
	}

	componentWillUnmount() {
		this.isUnmounted = true;
		this.removeTransitionEnd?.();
	}

	listenAnimateOutEnd() {
		const node = ReactDOM.findDOMNode(this);

		this.removeTransitionEnd?.();
		const remove = transitionEnd(
			node,
			event => {
				// ignore the transitions bubbling from the item content
				if (event.target !== node) {
					return;
				}
				remove();
				this.handleAnimateOutEnd();
			},
			null,
			TRANSITION_END_PADDING,
		);
		this.removeTransitionEnd = remove;
	}

	handleAnimateOutEnd() {
		if (this.isUnmounted) {
			return;
		}

		if (this.props.onAnimateOutEnd) {
			this.props.onAnimateOutEnd(this.props.index);
		}
	}

	startAnimation() {
		if (this.isUnmounted) {
			return;
		}

		this.setState({
			direction: this.props.direction === 'prev' ? 'right' : 'left',
		});
	}

	render() {
		const { direction, active, animateIn, animateOut, className, ...props } = this.props;

		delete props.onAnimateOutEnd;
		delete props.index;

		const classes = {
			item: true,
			active: (active && !animateIn) || animateOut,
		};
		if (direction && active && animateIn) {
			classes[direction] = true;
		}
		if (this.state.direction && (animateIn || animateOut)) {
			classes[this.state.direction] = true;
		}

		return <div {...props} className={classNames(className, classes)} />;
	}
}

CarouselItem.propTypes = propTypes;
CarouselItem.defaultProps = defaultProps;

export default CarouselItem;
