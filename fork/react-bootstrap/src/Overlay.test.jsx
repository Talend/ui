import { render, screen, waitFor } from '@testing-library/react';
import React from 'react';

import Overlay from './Overlay';

describe('<Overlay>', () => {
	it('uses the v5 render-prop API and preserves placement behavior', async () => {
		const container = document.createElement('div');
		const target = document.createElement('button');
		document.body.append(container, target);

		render(
			<Overlay
				show
				animation={false}
				container={container}
				target={() => target}
				placement="bottom"
			>
				<div data-testid="overlay-content">Overlay content</div>
			</Overlay>,
		);

		await waitFor(() => {
			expect(screen.getByTestId('overlay-content')).toHaveAttribute(
				'data-popper-placement',
				'bottom',
			);
		});
	});
});
