import{s as b}from"./iframe-BKbu-a3j.js";import{j as t}from"./index-DtpqkA6i.js";import{B as k,L as m}from"./chunk-6KYCQHYJ-C6hlHVoJ.js";import"./DialogBackdrop-ZRFkTL_5.js";import{D as e,B as h,e as d,l as y,c as w}from"./Skeleton-DZaLf0Tv.js";import"./useCopyToClipboard-CpF5MEHv.js";import"./index-CXxfuOr6.js";import"./TalendDesignTokens-JgHEBmOa.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Dd5xOr0N.js";b();const{action:o}=__STORYBOOK_MODULE_ACTIONS__,T={component:e,title:"Clickable/Dropdown"},r={render:n=>t.jsx(e,{...n,"aria-label":"Switch between Talend applications",items:[{icon:"talend-tdp-colored",label:"Link with icon",href:"https://tdp.cloud.talend.com",type:"link"},{icon:"talend-tmc-colored",label:"Button with icon",onClick:o("Button with icon clicked"),type:"button"}],children:t.jsx(d,{isDropdown:!0,onClick:()=>{},children:"App switcher"})})},l={render:n=>t.jsx(e,{...n,"aria-label":"Custom menu",items:[{label:"External link",href:"https://community.talend.com/s/?language=en_US",target:"_blank",type:"link"},{type:"divider"},{label:"Link",href:"/download",type:"link"},{label:"Another link",href:"/user",type:"link"},{type:"divider"},{label:"Button",onClick:()=>o("logged out"),type:"button"}],children:t.jsx(d,{isDropdown:!0,onClick:()=>{},children:"Dropdown"})})},s={render:n=>t.jsx(e,{...n,"aria-label":"Custom menu",items:[{type:"title",label:"This is a title"},{type:"divider"},{label:"Link",href:"/download",type:"link"},{label:"Another link",href:"/user",type:"link"}],children:t.jsx(w,{isDropdown:!0,onClick:()=>{},children:"Dropdown"})})},a=()=>t.jsx(k,{children:t.jsx(e,{"aria-label":"Custom menu",items:[{label:"Link",as:t.jsx(m,{to:"/destination"}),type:"link"},{label:"Another link",as:t.jsx(m,{to:"/destination-2"}),type:"link"}],children:t.jsx(y,{icon:"chevron-down",onClick:()=>{},children:"Dropdown"})})}),c={render:n=>t.jsx(e,{...n,"aria-label":"Custom menu",items:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vitae eleifend justo. Donec ultrices justo sit amet lectus pellentesque ornare. Integer nec ultrices augue. Curabitur vel mi euismod ipsum fermentum vestibulum id non elit. Donec rhoncus est eu tristique lacinia. Maecenas a mi ut lectus commodo molestie nec sed ipsum. Morbi pellentesque nisi at libero scelerisque vestibulum. Fusce elementum volutpat lobortis. Vestibulum sed blandit est. Duis pulvinar, erat eget consectetur ornare, risus odio mattis velit, quis tempor turpis nulla viverra dolor. Suspendisse sapien tellus, iaculis a urna vel, dignissim dapibus ex.".split(" ").map(i=>({label:i,type:"button",onClick(){console.log(`${i} click`)}})),children:t.jsx(d,{isDropdown:!0,onClick:()=>{},children:"Dropdown"})})},u={render:n=>t.jsx(e,{...n,"aria-label":"Custom menu",items:["Lorem ipsum dolor sit amet, consectetur adipiscing elit. ","Ut ultrices sit amet orci et venenatis.","Suspendisse potenti. Fusce tristique pretium quam a lacinia. ","Aliquam vel diam eu massa rhoncus tincidunt. ","Suspendisse diam lorem, consectetur mollis tincidunt vel, gravida ac tortor."].map(i=>({label:i,type:"button",onClick(){console.log(`${i} click`)}})),children:t.jsx(d,{isDropdown:!0,onClick:()=>{},children:"Dropdown"})})},p=()=>t.jsx(k,{children:t.jsx("span",{style:{padding:"20px"},children:t.jsx(e,{"aria-label":"Exhaustive contents demo",items:[{type:"title",label:"Title - Buttons are below"},{type:"divider"},{label:"Button",type:"button",onClick:()=>{o("clicked")}},{label:"Button selected",type:"button",onClick:()=>{o("clicked")},checked:!0},{label:"Button with icon",type:"button",icon:"zoom-plus",onClick:()=>{o("clicked")}},{label:"Button with too much copy to create an overflow",icon:"plus-stroke",type:"button",onClick:()=>{o("clicked")}},{type:"divider"},{type:"title",label:"Title - Links are below"},{type:"divider"},{label:"Link",type:"link",href:"/doc"},{label:"Link with icon",type:"link",href:"/doc",icon:"plus-stroke"},{label:"Router link with too much copy to create an overflow",type:"link",icon:"plus-stroke","data-testid":"link-as","data-test":"link-as",as:t.jsx(m,{to:"/documentation"})},{label:"External link with too much copy to create an overflow",type:"link",icon:"plus-stroke",target:"_blank",href:"https://talend.com"}],children:t.jsx(h,{onClick:()=>{},isDropdown:!0,children:"Dropdown"})})})}),q=["WithIcons","WithDividers","WithTitle","WithRouterLinks","WithManyItems","WithLongText","Basic"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => (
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
)`,...a.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => (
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
)`,...p.parameters?.docs?.source}}};export{p as Basic,l as WithDividers,r as WithIcons,u as WithLongText,c as WithManyItems,a as WithRouterLinks,s as WithTitle,q as __namedExportsOrder,T as default};
