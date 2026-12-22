import classNames from 'classnames';
import addEventListener from 'dom-helpers/addEventListener';
import canUseDOM from 'dom-helpers/canUseDOM';
import ownerDocument from 'dom-helpers/ownerDocument';
import removeEventListener from 'dom-helpers/removeEventListener';
import getScrollbarSize from 'dom-helpers/scrollbarSize';
import React from 'react';
import PropTypes from 'prop-types';
import ReactDOM from 'react-dom';
import { Modal as BaseModal } from 'react-overlays';
import elementType from 'prop-types-extra/lib/elementType';

import Fade from './Fade';
import Body from './ModalBody';
import ModalDialog from './ModalDialog';
import Footer from './ModalFooter';
import Header from './ModalHeader';
import Title from './ModalTitle';
import { bsClass, bsSizes, prefix } from './utils/bootstrapUtils';
import createChainedFunction from './utils/createChainedFunction';
import resolveElement from './utils/resolveElement';
import splitComponentProps from './utils/splitComponentProps';
import { Size } from './utils/StyleConfig';

const propTypes = {
	...BaseModal.propTypes,
	...ModalDialog.propTypes,

	/**
	 * Include a backdrop component. Specify 'static' for a backdrop that doesn't
	 * trigger an "onHide" when clicked.
	 */
	backdrop: PropTypes.oneOf(['static', true, false]),

	/**
	 * Add an optional extra class name to .modal-backdrop
	 * It could end up looking like class="modal-backdrop foo-modal-backdrop in".
	 */
	backdropClassName: PropTypes.string,

	/**
	 * Inline styles applied to .modal-backdrop
	 */
	backdropStyle: PropTypes.object,

	/**
	 * Close the modal when escape key is pressed
	 */
	keyboard: PropTypes.bool,

	/**
	 * Open and close the Modal with a slide and fade animation.
	 */
	animation: PropTypes.bool,

	/**
	 * A Component type that provides the modal content Markup. This is a useful
	 * prop when you want to use your own styles and markup to create a custom
	 * modal component.
	 */
	dialogComponentClass: elementType,

	/**
	 * When `true` The modal will automatically shift focus to itself when it
	 * opens, and replace it to the last focused element when it closes.
	 * Generally this should never be set to false as it makes the Modal less
	 * accessible to assistive technologies, like screen-readers.
	 */
	autoFocus: PropTypes.bool,

	/**
	 * When `true` The modal will prevent focus from leaving the Modal while
	 * open. Consider leaving the default value here, as it is necessary to make
	 * the Modal work well with assistive technologies, such as screen readers.
	 */
	enforceFocus: PropTypes.bool,

	/**
	 * When `true` The modal will restore focus to previously focused element once
	 * modal is hidden
	 */
	restoreFocus: PropTypes.bool,

	/**
	 * When `true` The modal will show itself.
	 */
	show: PropTypes.bool,

	/**
	 * A callback fired when the header closeButton or non-static backdrop is
	 * clicked. Required if either are specified.
	 */
	onHide: PropTypes.func,

	/**
	 * Callback fired before the Modal transitions in
	 */
	onEnter: PropTypes.func,

	/**
	 * Callback fired as the Modal begins to transition in
	 */
	onEntering: PropTypes.func,

	/**
	 * Callback fired after the Modal finishes transitioning in
	 */
	onEntered: PropTypes.func,

	/**
	 * Callback fired right before the Modal transitions out
	 */
	onExit: PropTypes.func,

	/**
	 * Callback fired as the Modal begins to transition out
	 */
	onExiting: PropTypes.func,

	/**
	 * Callback fired after the Modal finishes transitioning out
	 */
	onExited: PropTypes.func,

	/**
	 * @private
	 */
	container: BaseModal.propTypes.container,
};

const defaultProps = {
	show: false,
	backdrop: true,
	keyboard: true,
	autoFocus: true,
	enforceFocus: true,
	restoreFocus: true,
	onHide: () => {},
	animation: true,
	dialogComponentClass: ModalDialog,
};

const childContextTypes = {
	$bs_modal: PropTypes.shape({
		onHide: PropTypes.func,
	}),
};

/* eslint-disable no-use-before-define, react/no-multi-comp */
function DialogTransition(props) {
	return <Fade {...props} timeout={Modal.TRANSITION_DURATION} />;
}

function BackdropTransition(props) {
	return <Fade {...props} timeout={Modal.BACKDROP_TRANSITION_DURATION} />;
}

/* eslint-enable no-use-before-define */

/**
 * Gives access to the DOM node of any `dialogComponentClass`, whether or not it accepts refs.
 */
class DialogHolder extends React.Component {
	render() {
		const { component: Dialog, ...props } = this.props;
		return <Dialog {...props} />;
	}
}

DialogHolder.propTypes = {
	component: elementType.isRequired,
};

class Modal extends React.Component {
	constructor(props, context) {
		super(props, context);

		this.handleEntering = this.handleEntering.bind(this);
		this.handleExited = this.handleExited.bind(this);
		this.handleWindowResize = this.handleWindowResize.bind(this);
		this.handleDialogClick = this.handleDialogClick.bind(this);
		this.dialogRef = React.createRef();

		this.state = {
			style: {},
		};
	}

	getChildContext() {
		return {
			$bs_modal: {
				onHide: this.props.onHide,
			},
		};
	}

	componentWillUnmount() {
		// Clean up the listener if we need to.
		this.handleExited();
	}

	handleDialogClick(e) {
		if (this._ignoreBackdropClick || e.target !== e.currentTarget) {
			this._ignoreBackdropClick = false;
			return;
		}

		this.props.onHide();
	}

	handleEntering() {
		// FIXME: This should work even when animation is disabled.
		addEventListener(window, 'resize', this.handleWindowResize);
		this.updateStyle();
	}

	handleExited() {
		// FIXME: This should work even when animation is disabled.
		removeEventListener(window, 'resize', this.handleWindowResize);
	}

	handleWindowResize() {
		this.updateStyle();
	}

	updateStyle() {
		if (!canUseDOM) {
			return;
		}

		const dialogNode = this.dialogRef.current;
		if (!dialogNode) {
			return;
		}
		const dialogHeight = dialogNode.scrollHeight;

		const document = ownerDocument(dialogNode);
		const container = resolveElement(this.props.container) || document.body;
		// The body overflows when its scrollbar takes some of the window width.
		const bodyIsOverflowing =
			container === document.body
				? container.clientWidth < window.innerWidth
				: container.scrollHeight > container.clientHeight;
		const modalIsOverflowing = dialogHeight > document.documentElement.clientHeight;

		this.setState({
			style: {
				paddingRight: bodyIsOverflowing && !modalIsOverflowing ? getScrollbarSize() : undefined,
				paddingLeft: !bodyIsOverflowing && modalIsOverflowing ? getScrollbarSize() : undefined,
			},
		});
	}

	handleDialogBackdropMouseDown = () => {
		this._waitingForMouseUp = true;
	};

	handleMouseUp = ev => {
		const dialogNode = this.dialogRef.current;
		if (!dialogNode) {
			this._waitingForMouseUp = false;
			return;
		}
		if (this._waitingForMouseUp && ev.target === dialogNode) {
			this._ignoreBackdropClick = true;
		}
		this._waitingForMouseUp = false;
	};

	render() {
		const {
			backdrop,
			backdropClassName,
			backdropStyle,
			animation,
			container,
			show,
			dialogComponentClass: Dialog,
			className,
			style,
			children, // Just in case this get added to BaseModal propTypes.
			onEntering,
			onExited,
			...props
		} = this.props;

		const [baseModalProps, dialogProps] = splitComponentProps(props, BaseModal);

		const inClassName = show && !animation && 'in';

		const renderBackdrop = baseModalProps.renderBackdrop || (p => <div {...p} />);

		return (
			<BaseModal
				{...baseModalProps}
				container={container ? () => resolveElement(container) : undefined}
				show={show}
				containerClassName={prefix(props, 'open')}
				transition={animation ? DialogTransition : undefined}
				backdrop={backdrop}
				backdropTransition={animation ? BackdropTransition : undefined}
				onEntering={createChainedFunction(onEntering, this.handleEntering)}
				onExited={createChainedFunction(onExited, this.handleExited)}
				renderBackdrop={backdropProps =>
					renderBackdrop({
						...backdropProps,
						style: backdropStyle,
						className: classNames(prefix(props, 'backdrop'), backdropClassName, inClassName),
					})
				}
				renderDialog={({ ref, ...containerProps }) => (
					<DialogHolder
						{...containerProps}
						{...dialogProps}
						component={Dialog}
						ref={holder => {
							this.dialogRef.current = holder && ReactDOM.findDOMNode(holder);
							ref(this.dialogRef.current);
						}}
						style={{ ...this.state.style, ...style }}
						className={classNames(className, inClassName)}
						onClick={backdrop === true ? this.handleDialogClick : null}
						onMouseDownDialog={this.handleDialogBackdropMouseDown}
						onMouseUp={createChainedFunction(dialogProps.onMouseUp, this.handleMouseUp)}
					>
						{children}
					</DialogHolder>
				)}
			/>
		);
	}
}

Modal.propTypes = propTypes;
Modal.defaultProps = defaultProps;
Modal.childContextTypes = childContextTypes;

Modal.Body = Body;
Modal.Header = Header;
Modal.Title = Title;
Modal.Footer = Footer;

Modal.Dialog = ModalDialog;

Modal.TRANSITION_DURATION = 300;
Modal.BACKDROP_TRANSITION_DURATION = 150;

export default bsClass('modal', bsSizes([Size.LARGE, Size.SMALL], Modal));
