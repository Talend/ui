import{n as e,r as t}from"./rolldown-runtime-CRPlNszT.js";import{h as n}from"./iframe-D5Diij7_.js";import{n as r,t as i}from"./runtime-CMcCSL6H.js";import{t as a}from"./jsx-runtime-L4tNkU3j.js";import{n as o,ot as s,t as c}from"./src-C34gmjWH.js";import{Tt as l,Ut as u}from"./Enumeration-OpkEQApV.js";var d=t({NoDisclosure:()=>v,WithActions:()=>T,WithCustomIcon:()=>S,WithDescription:()=>C,WithDestructivePrimaryAction:()=>E,WithDisclosure:()=>y,WithEverything:()=>A,WithIcon:()=>b,WithNoClickableBackdrop:()=>w,WithNoEscape:()=>D,WithOverflowingContent:()=>k,WithOverflowingHeader:()=>O,__namedExportsOrder:()=>j,default:()=>_});function f(e){let[t,n]=m.useState(!1),{children:r,...i}=e;return h.jsxs(h.Fragment,{children:[h.jsx(l,{onClick:()=>n(!0),"data-test":`open-modal`,children:`See`}),t&&h.jsx(o,{header:{title:`(Default story title)`},onClose:()=>{g(`onClose`),n(!1)},...i,children:r||`(Default story child)`})]})}function p(){return h.jsxs(`div`,{children:[h.jsxs(`p`,{children:[h.jsx(`b`,{children:`STEP 1`}),h.jsx(`br`,{}),`For the pastry, put 175g plain flour, 100g cold butter, cut into pieces, 1 egg yolk and 4 tsp cold water into a food processor. Using the pulse button, process until the mix binds.`]}),h.jsxs(`p`,{children:[h.jsx(`b`,{children:`STEP 2`}),h.jsx(`br`,{}),`Tip the pastry onto a lightly floured surface, gather into a smooth ball, then roll out as thinly as you can.`]}),h.jsxs(`p`,{children:[h.jsx(`b`,{children:`STEP 3`}),h.jsx(`br`,{}),`Line a 23 x 2.5cm loose-bottomed, fluted flan tin, easing the pastry into the base.`]}),h.jsxs(`p`,{children:[h.jsx(`b`,{children:`STEP 4`}),h.jsx(`br`,{}),`Trim the pastry edges with scissors (save any trimmings) so it sits slightly above the tin (if it shrinks, it shouldn’t now go below the level of the tin). Press the pastry into the flutes, lightly prick the base with a fork, then chill for 10 mins.`]}),h.jsxs(`p`,{children:[h.jsx(`b`,{children:`STEP 5`}),h.jsx(`br`,{}),`Put a baking sheet in the oven and heat oven to 200C/fan 180C/gas 6. Line pastry case with foil, shiny side down, fill with dry beans and bake on the hot sheet for 15 mins.`]}),h.jsxs(`p`,{children:[h.jsx(`b`,{children:`STEP 6`}),h.jsx(`br`,{}),`Remove foil and beans and bake for 4-5 mins more until the pastry is pale golden. If you notice any small holes or cracks, patch up with pastry trimmings. You can make up to this point a day ahead.`]}),h.jsxs(`p`,{children:[h.jsx(`b`,{children:`STEP 7`}),h.jsx(`br`,{}),`While the pastry cooks, prepare the filling. Heat a small frying pan, tip in 200g lardons and fry for a couple of mins. Drain off any liquid that comes out, then continue cooking until the lardons just start to colour, but aren’t crisp. Remove and drain on paper towels.`]}),h.jsxs(`p`,{children:[h.jsx(`b`,{children:`STEP 8`}),h.jsx(`br`,{}),`Cut three quarters of the 50g gruyère into small dice and finely grate the rest. Scatter the diced gruyère and fried lardons over the bottom of the pastry case.`]}),h.jsxs(`p`,{children:[h.jsx(`b`,{children:`STEP 9`}),h.jsx(`br`,{}),`Using a spoon, beat 200ml crème fraîche to slacken it then slowly beat in 200ml double cream. Mix in 3 well beaten eggs. Season (you shouldn’t need much salt) and add a pinch of ground nutmeg. Pour three quarters of the filling into the pastry case.`]}),h.jsxs(`p`,{children:[h.jsx(`b`,{children:`STEP 10`}),h.jsx(`br`,{}),`Half-pull the oven shelf out and put the flan tin on the baking sheet. Quickly pour the rest of the filling into the pastry case – you get it right to the top this way. Scatter the grated cheese over the top, then carefully push the shelf back into the oven.`]}),h.jsxs(`p`,{children:[h.jsx(`b`,{children:`STEP 11`}),h.jsx(`br`,{}),`Lower the oven to 190C/fan 170C/gas 5. Bake for about 25 mins, or until golden and softly set (the centre should not feel too firm).`]}),h.jsxs(`p`,{children:[h.jsx(`b`,{children:`STEP 12`}),h.jsx(`br`,{}),`Let the quiche settle for 4-5 mins, then remove from the tin. Serve freshly baked, although it’s also good cold.`]}),h.jsx(`div`,{style:{width:`50%`,margin:`1.25rem auto 0`},children:h.jsx(`img`,{src:`https://img-3.journaldesfemmes.fr/csLNATf47C8IYJxFtQ4S-o1t0kw=/800x600/smart/5a1c637d7ef0426784dad14c29aaff55/recipe-jdf/10025089.jpg`,alt:`The quiche lorraine`})})]})}var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{i(),m=n(),c(),h=a(),r(),{action:g}=__STORYBOOK_MODULE_ACTIONS__,_={component:o,title:`Layout/Modal`},v=e=>h.jsx(f,{...e,header:{title:`No disclosure modal`},children:h.jsx(`p`,{children:`A basic modal with only a title and a text content.`})}),v.parameters={chromatic:{disableSnapshot:!0}},y=e=>h.jsx(o,{...e,header:{title:`With disclosure`},disclosure:h.jsx(l,{"data-test":`modal-disclosure`,onClick:()=>{},children:`Open the modal`}),children:h.jsx(`p`,{children:`A basic modal with an associated disclosure button.`})}),b=e=>h.jsx(f,{...e,header:{title:`With icon`,icon:`talend-file-hdfs-o`},children:h.jsx(`p`,{children:`A basic modal with title, a text content and an icon.`})}),b.parameters={chromatic:{disableSnapshot:!0}},x=h.jsx(`span`,{children:`👋`}),S=e=>h.jsx(f,{...e,header:{title:`With custom icon`,icon:x},children:h.jsx(`p`,{children:`A basic modal with title, a text content and a custom icon.`})}),S.parameters={chromatic:{disableSnapshot:!0}},C=e=>h.jsx(f,{...e,header:{title:`With description`,description:`That is the description`},children:h.jsx(`p`,{children:`A basic modal with title, a description and a text content.`})}),C.parameters={chromatic:{disableSnapshot:!0}},w=e=>h.jsx(f,{...e,header:{title:`With no clickable backdrop`,icon:`talend-file-hdfs-o`},preventInteractiveBackdrop:!0,children:h.jsx(`p`,{children:`A basic modal with title, a text content and an icon.`})}),w.parameters={chromatic:{disableSnapshot:!0}},T=e=>h.jsx(f,{...e,header:{title:`With actions`},primaryAction:{children:`Primary action`,onClick:g(`[Primary action] onClick`)},secondaryAction:{children:`Secondary action`,onClick:g(`[Secondary action] onClick`)},children:h.jsx(`p`,{children:`A modal with title, a text content, an icon and both available actions (primary and secondary).`})}),T.parameters={chromatic:{disableSnapshot:!0}},E=e=>h.jsx(f,{...e,header:{title:`With actions`},primaryAction:{children:`Primary action`,onClick:g(`[Primary action] onClick`),destructive:!0},children:h.jsx(`p`,{children:`A modal with a destructive primary action.`})}),E.parameters={chromatic:{disableSnapshot:!0}},D=()=>{let[e,t]=m.useState(!1);return h.jsxs(h.Fragment,{children:[h.jsx(l,{onClick:()=>t(!0),"data-test":`open-modal`,children:`See`}),e&&h.jsx(o,{header:{title:`A blocking modal`},onClose:()=>{g(`onClose`),t(!1)},preventEscaping:!0,children:h.jsxs(u,{gap:`M`,align:`center`,children:[h.jsxs(`p`,{children:[`A modal that doesn't trigger `,h.jsx(`code`,{children:`onClose`}),` when the backdrop is clicked and without the close button`]}),h.jsx(s,{onClick:()=>t(!1),"data-test":`close-modal`,children:`Close me !`})]})})]})},D.parameters={chromatic:{disableSnapshot:!0}},O=e=>h.jsx(f,{...e,header:{title:`With overflowing content (including the title and the description, text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text)`,description:`The description is also too long (text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text)`},children:`👋`}),O.parameters={chromatic:{disableSnapshot:!0}},k=e=>h.jsx(f,{...e,header:{title:`With overflowing content`},children:h.jsx(p,{})}),k.parameters={chromatic:{disableSnapshot:!0}},A=e=>h.jsx(f,{...e,header:{title:`With everything, including a long title (text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text)`,description:`... and description (text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text)`,icon:`talend-file-hdfs-o`},primaryAction:{children:`Primary action`,onClick:g(`[Primary action] onClick`)},secondaryAction:{children:`Secondary action`,onClick:g(`[Secondary action] onClick`),"data-feature":`secondary-action`},children:h.jsx(p,{})}),A.parameters={chromatic:{disableSnapshot:!0}},j=[`NoDisclosure`,`WithDisclosure`,`WithIcon`,`WithCustomIcon`,`WithDescription`,`WithNoClickableBackdrop`,`WithActions`,`WithDestructivePrimaryAction`,`WithNoEscape`,`WithOverflowingHeader`,`WithOverflowingContent`,`WithEverything`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`props => (
	<ModalStory {...props} header={{ title: 'No disclosure modal' }}>
		<p>A basic modal with only a title and a text content.</p>
	</ModalStory>
)`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`props => (
	<Modal
		{...props}
		header={{ title: 'With disclosure' }}
		disclosure={
			<ButtonPrimary data-test="modal-disclosure" onClick={() => {}}>
				Open the modal
			</ButtonPrimary>
		}
	>
		<p>A basic modal with an associated disclosure button.</p>
	</Modal>
)`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`props => (
	<ModalStory {...props} header={{ title: 'With icon', icon: 'talend-file-hdfs-o' }}>
		<p>A basic modal with title, a text content and an icon.</p>
	</ModalStory>
)`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`props => (
	<ModalStory {...props} header={{ title: 'With custom icon', icon: customIcon }}>
		<p>A basic modal with title, a text content and a custom icon.</p>
	</ModalStory>
)`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`props => (
	<ModalStory
		{...props}
		header={{ title: 'With description', description: 'That is the description' }}
	>
		<p>A basic modal with title, a description and a text content.</p>
	</ModalStory>
)`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`props => (
	<ModalStory
		{...props}
		header={{ title: 'With no clickable backdrop', icon: 'talend-file-hdfs-o' }}
		preventInteractiveBackdrop
	>
		<p>A basic modal with title, a text content and an icon.</p>
	</ModalStory>
)`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`props => (
	<ModalStory
		{...props}
		header={{ title: 'With actions' }}
		primaryAction={{
			children: 'Primary action',
			onClick: action('[Primary action] onClick'),
		}}
		secondaryAction={{
			children: 'Secondary action',
			onClick: action('[Secondary action] onClick'),
		}}
	>
		<p>
			A modal with title, a text content, an icon and both available actions (primary and
			secondary).
		</p>
	</ModalStory>
)`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`props => (
	<ModalStory
		{...props}
		header={{ title: 'With actions' }}
		primaryAction={{
			children: 'Primary action',
			onClick: action('[Primary action] onClick'),
			destructive: true,
		}}
	>
		<p>A modal with a destructive primary action.</p>
	</ModalStory>
)`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`() => {
	const [modalOpen, setModalOpen] = useState(false);
	return (
		<>
			<ButtonPrimary onClick={() => setModalOpen(true)} data-test="open-modal">
				See
			</ButtonPrimary>

			{modalOpen && (
				<Modal
					header={{ title: 'A blocking modal' }}
					onClose={() => {
						action('onClose');
						setModalOpen(false);
					}}
					preventEscaping
				>
					<StackVertical gap="M" align="center">
						<p>
							A modal that doesn't trigger <code>onClose</code> when the backdrop is clicked and
							without the close button
						</p>

						<LinkAsButton onClick={() => setModalOpen(false)} data-test="close-modal">
							Close me !
						</LinkAsButton>
					</StackVertical>
				</Modal>
			)}
		</>
	);
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`props => (
	<ModalStory
		{...props}
		header={{
			title:
				'With overflowing content (including the title and the description, text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text)',
			description:
				'The description is also too long (text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text)',
		}}
	>
		👋
	</ModalStory>
)`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`props => (
	<ModalStory {...props} header={{ title: 'With overflowing content' }}>
		<QuicheRecipe />
	</ModalStory>
)`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`props => (
	<ModalStory
		{...props}
		header={{
			title:
				'With everything, including a long title (text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text)',
			description:
				'... and description (text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text)',
			icon: 'talend-file-hdfs-o',
		}}
		primaryAction={{
			children: 'Primary action',
			onClick: action('[Primary action] onClick'),
		}}
		secondaryAction={{
			children: 'Secondary action',
			onClick: action('[Secondary action] onClick'),
			'data-feature': 'secondary-action',
		}}
	>
		<QuicheRecipe />
	</ModalStory>
)`,...A.parameters?.docs?.source}}}})))()}export{C as a,A as c,D as d,k as f,S as i,b as l,M as m,v as n,E as o,O as p,T as r,y as s,d as t,w as u};