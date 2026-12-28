import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{N as n,P as r}from"./iframe-CjhWUvma.js";import{t as i}from"./jsx-runtime-x_iW0LEf.js";import{t as a}from"./src-D2BpvhtI.js";import{Ct as o,Nt as s,Tt as c,sn as l,xt as u}from"./Enumeration-CzM-LMHW.js";import{n as d,r as f,t as p}from"./chunk-6KYCQHYJ-C9sV0dIA.js";var m=t({Basic:()=>w,WithDividers:()=>y,WithIcons:()=>v,WithLongText:()=>C,WithManyItems:()=>S,WithRouterLinks:()=>x,WithTitle:()=>b,__namedExportsOrder:()=>T,default:()=>_}),h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),f(),a(),h=i(),r(),{action:g}=__STORYBOOK_MODULE_ACTIONS__,_={component:s,title:`Clickable/Dropdown`},v={render:e=>h.jsx(s,{...e,"aria-label":`Switch between Talend applications`,items:[{icon:`talend-tdp-colored`,label:`Link with icon`,href:`https://tdp.cloud.talend.com`,type:`link`},{icon:`talend-tmc-colored`,label:`Button with icon`,onClick:g(`Button with icon clicked`),type:`button`}],children:h.jsx(u,{isDropdown:!0,onClick:()=>{},children:`App switcher`})})},y={render:e=>h.jsx(s,{...e,"aria-label":`Custom menu`,items:[{label:`External link`,href:`https://community.talend.com/s/?language=en_US`,target:`_blank`,type:`link`},{type:`divider`},{label:`Link`,href:`/download`,type:`link`},{label:`Another link`,href:`/user`,type:`link`},{type:`divider`},{label:`Button`,onClick:()=>g(`logged out`),type:`button`}],children:h.jsx(u,{isDropdown:!0,onClick:()=>{},children:`Dropdown`})})},b={render:e=>h.jsx(s,{...e,"aria-label":`Custom menu`,items:[{type:`title`,label:`This is a title`},{type:`divider`},{label:`Link`,href:`/download`,type:`link`},{label:`Another link`,href:`/user`,type:`link`}],children:h.jsx(o,{isDropdown:!0,onClick:()=>{},children:`Dropdown`})})},x=()=>h.jsx(p,{children:h.jsx(s,{"aria-label":`Custom menu`,items:[{label:`Link`,as:h.jsx(d,{to:`/destination`}),type:`link`},{label:`Another link`,as:h.jsx(d,{to:`/destination-2`}),type:`link`}],children:h.jsx(l,{icon:`chevron-down`,onClick:()=>{},children:`Dropdown`})})}),S={render:e=>h.jsx(s,{...e,"aria-label":`Custom menu`,items:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vitae eleifend justo. Donec ultrices justo sit amet lectus pellentesque ornare. Integer nec ultrices augue. Curabitur vel mi euismod ipsum fermentum vestibulum id non elit. Donec rhoncus est eu tristique lacinia. Maecenas a mi ut lectus commodo molestie nec sed ipsum. Morbi pellentesque nisi at libero scelerisque vestibulum. Fusce elementum volutpat lobortis. Vestibulum sed blandit est. Duis pulvinar, erat eget consectetur ornare, risus odio mattis velit, quis tempor turpis nulla viverra dolor. Suspendisse sapien tellus, iaculis a urna vel, dignissim dapibus ex.`.split(` `).map(e=>({label:e,type:`button`,onClick(){console.log(`${e} click`)}})),children:h.jsx(u,{isDropdown:!0,onClick:()=>{},children:`Dropdown`})})},C={render:e=>h.jsx(s,{...e,"aria-label":`Custom menu`,items:[`Lorem ipsum dolor sit amet, consectetur adipiscing elit. `,`Ut ultrices sit amet orci et venenatis.`,`Suspendisse potenti. Fusce tristique pretium quam a lacinia. `,`Aliquam vel diam eu massa rhoncus tincidunt. `,`Suspendisse diam lorem, consectetur mollis tincidunt vel, gravida ac tortor.`].map(e=>({label:e,type:`button`,onClick(){console.log(`${e} click`)}})),children:h.jsx(u,{isDropdown:!0,onClick:()=>{},children:`Dropdown`})})},w=()=>h.jsx(p,{children:h.jsx(`span`,{style:{padding:`20px`},children:h.jsx(s,{"aria-label":`Exhaustive contents demo`,items:[{type:`title`,label:`Title - Buttons are below`},{type:`divider`},{label:`Button`,type:`button`,onClick:()=>{g(`clicked`)}},{label:`Button selected`,type:`button`,onClick:()=>{g(`clicked`)},checked:!0},{label:`Button with icon`,type:`button`,icon:`zoom-plus`,onClick:()=>{g(`clicked`)}},{label:`Button with too much copy to create an overflow`,icon:`plus-stroke`,type:`button`,onClick:()=>{g(`clicked`)}},{type:`divider`},{type:`title`,label:`Title - Links are below`},{type:`divider`},{label:`Link`,type:`link`,href:`/doc`},{label:`Link with icon`,type:`link`,href:`/doc`,icon:`plus-stroke`},{label:`Router link with too much copy to create an overflow`,type:`link`,icon:`plus-stroke`,"data-testid":`link-as`,"data-test":`link-as`,as:h.jsx(d,{to:`/documentation`})},{label:`External link with too much copy to create an overflow`,type:`link`,icon:`plus-stroke`,target:`_blank`,href:`https://talend.com`}],children:h.jsx(c,{onClick:()=>{},isDropdown:!0,children:`Dropdown`})})})}),T=[`WithIcons`,`WithDividers`,`WithTitle`,`WithRouterLinks`,`WithManyItems`,`WithLongText`,`Basic`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<Dropdown
			{...props}
			aria-label="Switch between Talend applications"
			items={[
				{
					icon: 'talend-tdp-colored',
					label: 'Link with icon',
					href: 'https://tdp.cloud.talend.com',
					type: 'link',
				},
				{
					icon: 'talend-tmc-colored',
					label: 'Button with icon',
					onClick: action('Button with icon clicked'),
					type: 'button',
				},
			]}
		>
			<ButtonTertiary isDropdown onClick={() => {}}>
				App switcher
			</ButtonTertiary>
		</Dropdown>
	),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<Dropdown
			{...props}
			aria-label="Custom menu"
			items={[
				{
					label: 'External link',
					href: 'https://community.talend.com/s/?language=en_US',
					target: '_blank',
					type: 'link',
				},
				{
					type: 'divider',
				},
				{
					label: 'Link',
					href: '/download',
					type: 'link',
				},
				{
					label: 'Another link',
					href: '/user',
					type: 'link',
				},
				{
					type: 'divider',
				},
				{
					label: 'Button',
					onClick: () => action('logged out'),
					type: 'button',
				},
			]}
		>
			<ButtonTertiary isDropdown onClick={() => {}}>
				Dropdown
			</ButtonTertiary>
		</Dropdown>
	),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<Dropdown
			{...props}
			aria-label="Custom menu"
			items={[
				{
					type: 'title',
					label: 'This is a title',
				},
				{
					type: 'divider',
				},
				{
					label: 'Link',
					href: '/download',
					type: 'link',
				},
				{
					label: 'Another link',
					href: '/user',
					type: 'link',
				},
			]}
		>
			<ButtonSecondary isDropdown onClick={() => {}}>
				Dropdown
			</ButtonSecondary>
		</Dropdown>
	),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`() => (
	<BrowserRouter>
		<Dropdown
			aria-label="Custom menu"
			items={[
				{
					label: 'Link',
					as: <RouterLink to="/destination" />,
					type: 'link',
				},
				{
					label: 'Another link',
					as: <RouterLink to="/destination-2" />,
					type: 'link',
				},
			]}
		>
			<ButtonIcon icon="chevron-down" onClick={() => {}}>
				Dropdown
			</ButtonIcon>
		</Dropdown>
	</BrowserRouter>
)`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<Dropdown
			{...props}
			aria-label="Custom menu"
			items={'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vitae eleifend justo. Donec ultrices justo sit amet lectus pellentesque ornare. Integer nec ultrices augue. Curabitur vel mi euismod ipsum fermentum vestibulum id non elit. Donec rhoncus est eu tristique lacinia. Maecenas a mi ut lectus commodo molestie nec sed ipsum. Morbi pellentesque nisi at libero scelerisque vestibulum. Fusce elementum volutpat lobortis. Vestibulum sed blandit est. Duis pulvinar, erat eget consectetur ornare, risus odio mattis velit, quis tempor turpis nulla viverra dolor. Suspendisse sapien tellus, iaculis a urna vel, dignissim dapibus ex.'
				.split(' ')
				.map(word => ({
					label: word,
					type: 'button',
					onClick() {
						// eslint-disable-next-line no-console
						console.log(\`\${word} click\`);
					},
				}))}
		>
			<ButtonTertiary isDropdown onClick={() => {}}>
				Dropdown
			</ButtonTertiary>
		</Dropdown>
	),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<Dropdown
			{...props}
			aria-label="Custom menu"
			items={[
				'Lorem ipsum dolor sit amet, consectetur adipiscing elit. ',
				'Ut ultrices sit amet orci et venenatis.',
				'Suspendisse potenti. Fusce tristique pretium quam a lacinia. ',
				'Aliquam vel diam eu massa rhoncus tincidunt. ',
				'Suspendisse diam lorem, consectetur mollis tincidunt vel, gravida ac tortor.',
			].map(sentence => ({
				label: sentence,
				type: 'button',
				onClick() {
					// eslint-disable-next-line no-console
					console.log(\`\${sentence} click\`);
				},
			}))}
		>
			<ButtonTertiary isDropdown onClick={() => {}}>
				Dropdown
			</ButtonTertiary>
		</Dropdown>
	),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`() => (
	<BrowserRouter>
		<span style={{ padding: '20px' }}>
			<Dropdown
				aria-label="Exhaustive contents demo"
				items={[
					{
						type: 'title',
						label: 'Title - Buttons are below',
					},
					{ type: 'divider' },
					{
						label: 'Button',
						type: 'button',
						onClick: () => {
							action('clicked');
						},
					},
					{
						label: 'Button selected',
						type: 'button',
						onClick: () => {
							action('clicked');
						},
						checked: true,
					},
					{
						label: 'Button with icon',
						type: 'button',
						icon: 'zoom-plus',
						onClick: () => {
							action('clicked');
						},
					},
					{
						label: 'Button with too much copy to create an overflow',
						icon: 'plus-stroke',
						type: 'button',
						onClick: () => {
							action('clicked');
						},
					},
					{ type: 'divider' },
					{
						type: 'title',
						label: 'Title - Links are below',
					},
					{ type: 'divider' },
					{
						label: 'Link',
						type: 'link',
						href: '/doc',
					},
					{
						label: 'Link with icon',
						type: 'link',
						href: '/doc',
						icon: 'plus-stroke',
					},
					{
						label: 'Router link with too much copy to create an overflow',
						type: 'link',
						icon: 'plus-stroke',
						'data-testid': 'link-as',
						'data-test': 'link-as',
						as: <RouterLink to="/documentation" />,
					},
					{
						label: 'External link with too much copy to create an overflow',
						type: 'link',
						icon: 'plus-stroke',
						target: '_blank',
						href: 'https://talend.com',
					},
				]}
			>
				<ButtonPrimary onClick={() => {}} isDropdown>
					Dropdown
				</ButtonPrimary>
			</Dropdown>
		</span>
	</BrowserRouter>
)`,...w.parameters?.docs?.source}}}})))()}export{C as a,b as c,v as i,E as l,m as n,S as o,y as r,x as s,w as t};