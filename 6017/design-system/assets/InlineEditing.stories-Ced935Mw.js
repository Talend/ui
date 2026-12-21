import{n as e,r as t}from"./rolldown-runtime-CRPlNszT.js";import{h as n}from"./iframe-D5Diij7_.js";import{n as r,t as i}from"./runtime-CMcCSL6H.js";import{t as a}from"./jsx-runtime-L4tNkU3j.js";import{t as o}from"./src-C34gmjWH.js";import{C as s,Ut as c,x as l}from"./Enumeration-OpkEQApV.js";var u=t({AsHeading:()=>E,ControlEditionMode:()=>k,ControlledComponent:()=>y,Default:()=>x,DefaultEditionMode:()=>O,EmptyTextWithPlaceholder:()=>v,InUse:()=>A,IsRequired:()=>S,LoadingMode:()=>D,LongTextInTextarea:()=>T,Text:()=>_,Textarea:()=>b,WithEllipsis:()=>C,WithTextarea:()=>w,__namedExportsOrder:()=>j,default:()=>g});function d({...e}){let[t,n]=p.useState({id:`object-1`,name:`my first object`}),[r,i]=p.useState(t.name);return m.jsxs(c,{gap:`M`,children:[m.jsx(l.Text,{label:`Edit the value`,placeholder:`What is your Lorem Ipsum?`,value:r,onCancel:()=>i(t.name),onChangeValue:e=>i(e),onEdit:(e,r)=>n({...t,name:r}),...e}),m.jsx(`label`,{children:`Data = ${JSON.stringify(t)}`})]})}function f({...e}){let[t,n]=p.useState(!1);return m.jsxs(m.Fragment,{children:[m.jsx(s.ToggleSwitch,{placeholder:`Placeholder`,name:`edition-mode`,label:`Toggle edition mode`,isInline:!0,defaultChecked:!1,checked:t,onChange:e=>n(e.target.checked)}),m.jsx(l.Text,{placeholder:`Input a crawler name`,label:`Crawler name`,defaultValue:`Lorem ipsum dolor sit amet`,isEditMode:!1,isEditing:t,onChangeEditing:e=>n(e),...e})]})}var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{i(),p=n(),o(),m=a(),r(),{action:h}=__STORYBOOK_MODULE_ACTIONS__,g={component:l,title:`Form/InlineEditing`},_={render:e=>m.jsx(l.Text,{label:`Edit the value`,placeholder:`What is your Lorem Ipsum?`,defaultValue:`Lorem Ipsum`,onEdit:h(`onEdit`),...e})},v={render:e=>m.jsx(l.Text,{label:`Edit the value`,placeholder:`This is a placeholder`,onEdit:h(`onEdit`),...e})},y={render:e=>m.jsx(d,{...e})},b={render:e=>m.jsx(l.Textarea,{label:`Edit the value`,placeholder:`What is your Lorem Ipsum?`,defaultValue:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer in massa velit. Duis vestibulum lectus id lacinia aliquam. Aliquam erat volutpat. Donec dignissim augue eu eros blandit faucibus eu quis nulla. In hac habitasse platea dictumst. Ut egestas viverra sem, et dictum elit lacinia interdum. Vivamus accumsan pulvinar faucibus. Donec vestibulum mauris vitae sem lacinia, eget fringilla leo efficitur. In hac habitasse platea dictumst. Nullam consectetur nunc quis tortor congue imperdiet. Ut lobortis suscipit enim, in aliquet sem viverra ut. Sed finibus ex elit, quis ultricies nulla tincidunt sit amet. Maecenas gravida diam ex, vel aliquam tortor elementum et. Duis vitae ligula tristique est iaculis consequat. Nullam in ipsum turpis. Cras aliquam tellus quis turpis convallis, ut faucibus quam tincidunt.`,onEdit:h(`onEdit`),...e})},x={render:e=>m.jsx(l,{label:`Edit the value`,placeholder:`What is your Lorem Ipsum?`,defaultValue:`Lorem ipsum dolor sit amet`,onEdit:h(`onEdit`),...e})},S={render:e=>m.jsx(l.Text,{placeholder:`Input a crawler name`,label:`Crawler name`,required:!0,defaultValue:``,onEdit:h(`onEdit`),...e})},C={render:e=>m.jsx(l.Text,{placeholder:`Input a crawler name`,label:`Crawler name`,defaultValue:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi nulla augue, fermentum ac scelerisque quis, aliquet et arcu. Nullam quis sem pulvinar, venenatis nunc vel, lobortis libero`,onEdit:h(`onEdit`),...e})},w={render:e=>m.jsx(l.Textarea,{placeholder:`Input a crawler name`,label:`Crawler name`,defaultValue:`Lorem ipsum dolor sit amet`,onEdit:h(`onEdit`),...e})},T={render:e=>m.jsx(l.Textarea,{label:`Crawler name`,defaultValue:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi nulla augue, fermentum ac scelerisque quis, aliquet et arcu. Nullam quis sem pulvinar, venenatis nunc vel, lobortis libero`,placeholder:`Enter a description`,onEdit:h(`onEdit`),...e})},E={render:e=>m.jsx(l.Text,{placeholder:`Input a crawler name`,label:`AS H3 Crawler name`,defaultValue:`Lorem ipsum dolor sit amet`,renderValueAs:`h3`,onEdit:h(`onEdit`),...e})},D={render:e=>m.jsx(l.Text,{placeholder:`Input a crawler name`,label:`Crawler name`,defaultValue:`Lorem ipsum dolor sit amet`,loading:!0,onEdit:h(`onEdit`),...e})},O={render:e=>m.jsx(l.Text,{placeholder:`Input a crawler name`,label:`Crawler name`,defaultValue:`Lorem ipsum dolor sit amet`,isEditMode:!0,...e})},k={render:e=>m.jsx(f,{...e})},A=e=>{let[t,n]=p.useState(`this is a default value`),[r,i]=p.useState(!1),[a,o]=p.useState(!1);return m.jsx(m.Fragment,{children:m.jsx(l.Text,{placeholder:`Input a crawler name`,label:`Crawler name`,loading:a,defaultValue:t,hasError:r,onToggle:h(`onToggle`),onEdit:()=>{i(!1),o(!0),setTimeout(()=>{o(!1),n(t),i(!0)},2e3)},onCancel:()=>{i(!1)},"aria-describedby":`inlinemessage-id`,description:r?`An error occurred`:void 0,...e})})},j=[`Text`,`EmptyTextWithPlaceholder`,`ControlledComponent`,`Textarea`,`Default`,`IsRequired`,`WithEllipsis`,`WithTextarea`,`LongTextInTextarea`,`AsHeading`,`LoadingMode`,`DefaultEditionMode`,`ControlEditionMode`,`InUse`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Text
			label="Edit the value"
			placeholder="What is your Lorem Ipsum?"
			defaultValue="Lorem Ipsum"
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Text
			label="Edit the value"
			placeholder="This is a placeholder"
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => <ControlledInlineEditing {...props} />,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Textarea
			label="Edit the value"
			placeholder="What is your Lorem Ipsum?"
			defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer in massa velit. Duis vestibulum lectus id lacinia aliquam. Aliquam erat volutpat. Donec dignissim augue eu eros blandit faucibus eu quis nulla. In hac habitasse platea dictumst. Ut egestas viverra sem, et dictum elit lacinia interdum. Vivamus accumsan pulvinar faucibus. Donec vestibulum mauris vitae sem lacinia, eget fringilla leo efficitur. In hac habitasse platea dictumst. Nullam consectetur nunc quis tortor congue imperdiet. Ut lobortis suscipit enim, in aliquet sem viverra ut. Sed finibus ex elit, quis ultricies nulla tincidunt sit amet. Maecenas gravida diam ex, vel aliquam tortor elementum et. Duis vitae ligula tristique est iaculis consequat. Nullam in ipsum turpis. Cras aliquam tellus quis turpis convallis, ut faucibus quam tincidunt."
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing
			label="Edit the value"
			placeholder="What is your Lorem Ipsum?"
			defaultValue="Lorem ipsum dolor sit amet"
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Text
			placeholder="Input a crawler name"
			label="Crawler name"
			required
			defaultValue=""
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Text
			placeholder="Input a crawler name"
			label="Crawler name"
			defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi nulla augue, fermentum ac scelerisque quis, aliquet et arcu. Nullam quis sem pulvinar, venenatis nunc vel, lobortis libero"
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Textarea
			placeholder="Input a crawler name"
			label="Crawler name"
			defaultValue="Lorem ipsum dolor sit amet"
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Textarea
			label="Crawler name"
			defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi nulla augue, fermentum ac scelerisque quis, aliquet et arcu. Nullam quis sem pulvinar, venenatis nunc vel, lobortis libero"
			placeholder="Enter a description"
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Text
			placeholder="Input a crawler name"
			label="AS H3 Crawler name"
			defaultValue="Lorem ipsum dolor sit amet"
			renderValueAs="h3"
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Text
			placeholder="Input a crawler name"
			label="Crawler name"
			defaultValue="Lorem ipsum dolor sit amet"
			loading
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Text
			placeholder="Input a crawler name"
			label="Crawler name"
			defaultValue="Lorem ipsum dolor sit amet"
			isEditMode={true}
			{...props}
		/>
	),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => <WithControlledEditionMode {...props} />,
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`(props: Story) => {
	const [data, setData] = useState('this is a default value');
	const [error, setError] = useState(false);
	const [loading, setLoading] = useState(false);
	const onCancel = () => {
		setError(false);
	};
	const onEdit = () => {
		setError(false);
		setLoading(true);
		setTimeout(() => {
			setLoading(false);
			setData(data);
			setError(true);
		}, 2000);
	};

	return (
		<>
			<InlineEditing.Text
				placeholder="Input a crawler name"
				label="Crawler name"
				loading={loading}
				defaultValue={data}
				hasError={error}
				onToggle={action('onToggle')}
				onEdit={onEdit}
				onCancel={onCancel}
				aria-describedby="inlinemessage-id"
				description={error ? 'An error occurred' : undefined}
				{...props}
			/>
		</>
	);
}`,...A.parameters?.docs?.source}}}})))()}export{O as a,u as c,_ as d,b as f,M as h,x as i,D as l,w as m,k as n,v as o,C as p,y as r,A as s,E as t,T as u};