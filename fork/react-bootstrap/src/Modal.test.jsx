import { render as rtlRender } from '@testing-library/react';
import React from 'react';
import ReactDOM from 'react-dom';
import ReactTestUtils from 'react-dom/test-utils';
import { Modal as BaseModal } from 'react-overlays';
import { fireEvent, render as renderInDocument } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Modal from '../src/Modal';

import { render } from './helpers';

describe('<Modal>', () => {
	let mountPoint;

	beforeEach(() => {
		mountPoint = document.createElement('div');
		document.body.appendChild(mountPoint);
	});

	afterEach(() => {
		ReactDOM.unmountComponentAtNode(mountPoint);
		document.body.removeChild(mountPoint);
	});

	it('renders in a custom container and preserves static backdrop behavior', async () => {
		const container = document.createElement('div');
		document.body.appendChild(container);
		const onHide = vi.fn();
		const user = userEvent.setup();

		renderInDocument(
			<Modal show animation={false} backdrop="static" container={container} onHide={onHide}>
				<Modal.Body>Message</Modal.Body>
			</Modal>,
		);

		expect(container.querySelector('[role="dialog"]')).not.toBeNull();
		const backdropElement = container.querySelector('.modal-backdrop');
		expect(backdropElement).toBeInTheDocument();
		await user.click(backdropElement);
		expect(onHide).not.toHaveBeenCalled();

		container.remove();
	});

	it('ignores a drag onto the modal surface but dismisses on a click', async () => {
		const onHide = vi.fn();
		const user = userEvent.setup();
		const modalRef = React.createRef();

		renderInDocument(
			<Modal ref={modalRef} show animation={false} backdrop onHide={onHide}>
				<Modal.Body>Message</Modal.Body>
			</Modal>,
		);

		const surface = document.body.querySelector('.modal');
		expect(modalRef.current.dialogRef.current).toBe(surface);
		fireEvent.mouseDown(surface.querySelector('.modal-dialog'));
		fireEvent.mouseUp(surface);
		fireEvent.click(surface);
		expect(onHide).not.toHaveBeenCalled();

		await user.click(surface);

		expect(onHide).toHaveBeenCalledTimes(1);
	});

	it('applies className, style and backdrop props', () => {
		renderInDocument(
			<Modal
				show
				animation={false}
				className="my-modal"
				style={{ color: 'red' }}
				backdropClassName="my-backdrop"
				backdropStyle={{ opacity: 0.2 }}
			>
				<Modal.Body>Message</Modal.Body>
			</Modal>,
		);

		const dialog = document.body.querySelector('.modal');
		expect(dialog).toHaveClass('my-modal', 'in');
		expect(dialog.style.color).toBe('red');
		const backdropElement = document.body.querySelector('.modal-backdrop');
		expect(backdropElement).toHaveClass('my-backdrop', 'in');
		expect(backdropElement).toHaveStyle({ opacity: 0.2 });
	});

	it('dismisses when clicking the modal surface by default', async () => {
		const onHide = vi.fn();
		const user = userEvent.setup();
		renderInDocument(
			<Modal show onHide={onHide}>
				<Modal.Body>Message</Modal.Body>
			</Modal>,
		);

		await user.click(document.body.querySelector('.modal'));
		expect(onHide).toHaveBeenCalledTimes(1);
	});

	it('supports a function component as dialogComponentClass', () => {
		const modalRef = React.createRef();
		const CustomDialog = ({ children }) => <div data-testid="custom">{children}</div>;
		const { getByTestId } = renderInDocument(
			<Modal ref={modalRef} show dialogComponentClass={CustomDialog}>
				Message
			</Modal>,
		);

		expect(modalRef.current.dialogRef.current).toBe(getByTestId('custom'));
	});

	xit('Should render the modal content', () => {
		const noOp = () => {};
		const instance = render(
			<Modal show onHide={noOp} animation={false}>
				<strong>Message</strong>
			</Modal>,
			mountPoint,
		);

		assert.ok(instance._modal.getDialogElement().querySelector('strong'));
	});

	xit('Should close the modal when the modal dialog is clicked', done => {
		const doneOp = () => {
			done();
		};

		const instance = render(
			<Modal show onHide={doneOp}>
				<strong>Message</strong>
			</Modal>,
			mountPoint,
		);

		const dialog = instance._modal.getDialogElement();

		ReactTestUtils.Simulate.click(dialog);
	});

	xit('Should not close the modal when the "static" dialog is clicked', () => {
		const onHideSpy = sinon.spy();
		const instance = render(
			<Modal show onHide={onHideSpy} backdrop="static">
				<strong>Message</strong>
			</Modal>,
			mountPoint,
		);

		const dialog = instance._modal.getDialogElement();

		ReactTestUtils.Simulate.click(dialog);

		expect(onHideSpy).to.not.have.been.called;
	});

	xit('Should close the modal when the modal close button is clicked', done => {
		const doneOp = () => {
			done();
		};

		const instance = render(
			<Modal show onHide={doneOp}>
				<Modal.Header closeButton />
				<strong>Message</strong>
			</Modal>,
			mountPoint,
		);

		const button = instance._modal.getDialogElement().getElementsByClassName('close')[0];

		ReactTestUtils.Simulate.click(button);
	});

	xit('Should pass className to the dialog', () => {
		const noOp = () => {};
		const instance = render(
			<Modal show className="mymodal" onHide={noOp}>
				<strong>Message</strong>
			</Modal>,
			mountPoint,
		);

		const dialog = instance._modal.getDialogElement();

		assert.ok(dialog.className.match(/\bmymodal\b/));
	});

	xit('Should use bsClass on the dialog', () => {
		const noOp = () => {};
		const instance = render(
			<Modal show bsClass="mymodal" onHide={noOp}>
				<strong>Message</strong>
			</Modal>,
			mountPoint,
		);

		const modal = instance._modal.getDialogElement();

		assert.ok(modal.className.match(/\bmymodal\b/));
		assert.ok(modal.children[0].className.match(/\bmymodal-dialog\b/));
		assert.ok(modal.children[0].children[0].className.match(/\bmymodal-content\b/));

		const baseModal = ReactTestUtils.findRenderedComponentWithType(instance, BaseModal);
		assert.ok(baseModal.backdrop.className.match(/\bmymodal-backdrop\b/));
	});

	xit('Should use backdropClassName to add classes to the backdrop', () => {
		const noOp = () => {};
		const instance = render(
			<Modal show backdropClassName="my-modal-backdrop" onHide={noOp}>
				<strong>Message</strong>
			</Modal>,
			mountPoint,
		);

		const baseModal = ReactTestUtils.findRenderedComponentWithType(instance, BaseModal);
		assert.ok(baseModal.backdrop.className.match(/\bmodal-backdrop my-modal-backdrop\b/));
	});

	xit('Should pass bsSize to the dialog', () => {
		const noOp = () => {};
		const instance = render(
			<Modal show bsSize="small" onHide={noOp}>
				<strong>Message</strong>
			</Modal>,
			mountPoint,
		);

		const dialog = instance._modal.getDialogElement().getElementsByClassName('modal-dialog')[0];

		assert.ok(dialog.className.match(/\bmodal-sm\b/));
	});

	xit('Should pass dialog style to the dialog', () => {
		const noOp = () => {};
		const instance = render(
			<Modal show style={{ top: 1000 }} onHide={noOp}>
				<strong>Message</strong>
			</Modal>,
			mountPoint,
		);

		const dialog = instance._modal.getDialogElement();

		assert.ok(dialog.style.top === '1000px');
	});

	xit('Should pass dialogClassName to the dialog', () => {
		const noOp = () => {};
		const instance = render(
			<Modal show dialogClassName="testCss" onHide={noOp}>
				<strong>Message</strong>
			</Modal>,
			mountPoint,
		);

		const dialog = instance._modal.getDialogElement().querySelector('.modal-dialog');

		assert.ok(dialog.className.match(/\btestCss\b/));
	});

	xit('Should use dialogComponentClass', () => {
		const noOp = () => {};

		function CustomDialog() {
			return <div className="custom-dialog" tabIndex="-1" />;
		}

		const instance = render(
			<Modal show dialogComponentClass={CustomDialog} onHide={noOp}>
				<strong>Message</strong>
			</Modal>,
			mountPoint,
		);

		assert.equal(instance._modal.getDialogElement().className, 'custom-dialog');
	});

	xit('Should pass transition callbacks to Transition', done => {
		let count = 0;
		const increment = () => {
			++count;
		};

		const instance = render(
			<Modal
				show
				onHide={() => {}}
				onExit={increment}
				onExiting={increment}
				onExited={() => {
					increment();
					expect(count).to.equal(6);
					done();
				}}
				onEnter={increment}
				onEntering={increment}
				onEntered={() => {
					increment();
					instance.renderWithProps({ show: false });
				}}
			>
				<strong>Message</strong>
			</Modal>,
			mountPoint,
		);
	});

	it('should remove resize listener when unmounted', () => {
		const addSpy = vi.spyOn(window, 'addEventListener');
		const removeSpy = vi.spyOn(window, 'removeEventListener');
		const getResizeHandlers = spy =>
			spy.mock.calls.filter(([name]) => name === 'resize').map(([, handler]) => handler);

		const { unmount } = rtlRender(
			<Modal show onHide={() => {}}>
				Foo
			</Modal>,
		);
		const added = getResizeHandlers(addSpy);
		expect(added).toHaveLength(1);

		unmount();
		expect(getResizeHandlers(removeSpy)).toContain(added[0]);

		addSpy.mockRestore();
		removeSpy.mockRestore();
	});
});
