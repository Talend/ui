import{r as l,s as w}from"./iframe-BKbu-a3j.js";import{j as e}from"./index-DtpqkA6i.js";import"./DialogBackdrop-ZRFkTL_5.js";import{C as a,F as V,a as y}from"./Skeleton-DZaLf0Tv.js";import"./useCopyToClipboard-CpF5MEHv.js";import"./index-CXxfuOr6.js";import"./TalendDesignTokens-JgHEBmOa.js";w();const{action:r}=__STORYBOOK_MODULE_ACTIONS__,j={component:a,title:"Form/InlineEditing"},u={render:t=>e.jsx(a.Text,{label:"Edit the value",placeholder:"What is your Lorem Ipsum?",defaultValue:"Lorem Ipsum",onEdit:r("onEdit"),...t})},d={render:t=>e.jsx(a.Text,{label:"Edit the value",placeholder:"This is a placeholder",onEdit:r("onEdit"),...t})};function M({...t}){const[n,o]=l.useState({id:"object-1",name:"my first object"}),[i,s]=l.useState(n.name);return e.jsxs(y,{gap:"M",children:[e.jsx(a.Text,{label:"Edit the value",placeholder:"What is your Lorem Ipsum?",value:i,onCancel:()=>s(n.name),onChangeValue:S=>s(S),onEdit:(S,q)=>o({...n,name:q}),...t}),e.jsx("label",{children:`Data = ${JSON.stringify(n)}`})]})}const c={render:t=>e.jsx(M,{...t})},m={render:t=>e.jsx(a.Textarea,{label:"Edit the value",placeholder:"What is your Lorem Ipsum?",defaultValue:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer in massa velit. Duis vestibulum lectus id lacinia aliquam. Aliquam erat volutpat. Donec dignissim augue eu eros blandit faucibus eu quis nulla. In hac habitasse platea dictumst. Ut egestas viverra sem, et dictum elit lacinia interdum. Vivamus accumsan pulvinar faucibus. Donec vestibulum mauris vitae sem lacinia, eget fringilla leo efficitur. In hac habitasse platea dictumst. Nullam consectetur nunc quis tortor congue imperdiet. Ut lobortis suscipit enim, in aliquet sem viverra ut. Sed finibus ex elit, quis ultricies nulla tincidunt sit amet. Maecenas gravida diam ex, vel aliquam tortor elementum et. Duis vitae ligula tristique est iaculis consequat. Nullam in ipsum turpis. Cras aliquam tellus quis turpis convallis, ut faucibus quam tincidunt.",onEdit:r("onEdit"),...t})},p={render:t=>e.jsx(a,{label:"Edit the value",placeholder:"What is your Lorem Ipsum?",defaultValue:"Lorem ipsum dolor sit amet",onEdit:r("onEdit"),...t})},g={render:t=>e.jsx(a.Text,{placeholder:"Input a crawler name",label:"Crawler name",required:!0,defaultValue:"",onEdit:r("onEdit"),...t})},E={render:t=>e.jsx(a.Text,{placeholder:"Input a crawler name",label:"Crawler name",defaultValue:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi nulla augue, fermentum ac scelerisque quis, aliquet et arcu. Nullam quis sem pulvinar, venenatis nunc vel, lobortis libero",onEdit:r("onEdit"),...t})},h={render:t=>e.jsx(a.Textarea,{placeholder:"Input a crawler name",label:"Crawler name",defaultValue:"Lorem ipsum dolor sit amet",onEdit:r("onEdit"),...t})},f={render:t=>e.jsx(a.Textarea,{label:"Crawler name",defaultValue:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi nulla augue, fermentum ac scelerisque quis, aliquet et arcu. Nullam quis sem pulvinar, venenatis nunc vel, lobortis libero",placeholder:"Enter a description",onEdit:r("onEdit"),...t})},b={render:t=>e.jsx(a.Text,{placeholder:"Input a crawler name",label:"AS H3 Crawler name",defaultValue:"Lorem ipsum dolor sit amet",renderValueAs:"h3",onEdit:r("onEdit"),...t})},x={render:t=>e.jsx(a.Text,{placeholder:"Input a crawler name",label:"Crawler name",defaultValue:"Lorem ipsum dolor sit amet",loading:!0,onEdit:r("onEdit"),...t})},v={render:t=>e.jsx(a.Text,{placeholder:"Input a crawler name",label:"Crawler name",defaultValue:"Lorem ipsum dolor sit amet",isEditMode:!0,...t})};function D({...t}){const[n,o]=l.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(V.ToggleSwitch,{placeholder:"Placeholder",name:"edition-mode",label:"Toggle edition mode",isInline:!0,defaultChecked:!1,checked:n,onChange:i=>o(i.target.checked)}),e.jsx(a.Text,{placeholder:"Input a crawler name",label:"Crawler name",defaultValue:"Lorem ipsum dolor sit amet",isEditMode:!1,isEditing:n,onChangeEditing:i=>o(i),...t})]})}const I={render:t=>e.jsx(D,{...t})},T=t=>{const[n,o]=l.useState("this is a default value"),[i,s]=l.useState(!1),[S,q]=l.useState(!1),C=()=>{s(!1)},L=()=>{s(!1),q(!0),setTimeout(()=>{q(!1),o(n),s(!0)},2e3)};return e.jsx(e.Fragment,{children:e.jsx(a.Text,{placeholder:"Input a crawler name",label:"Crawler name",loading:S,defaultValue:n,hasError:i,onToggle:r("onToggle"),onEdit:L,onCancel:C,"aria-describedby":"inlinemessage-id",description:i?"An error occurred":void 0,...t})})},W=["Text","EmptyTextWithPlaceholder","ControlledComponent","Textarea","Default","IsRequired","WithEllipsis","WithTextarea","LongTextInTextarea","AsHeading","LoadingMode","DefaultEditionMode","ControlEditionMode","InUse"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Text
			label="Edit the value"
			placeholder="What is your Lorem Ipsum?"
			defaultValue="Lorem Ipsum"
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Text
			label="Edit the value"
			placeholder="This is a placeholder"
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => <ControlledInlineEditing {...props} />,
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Textarea
			label="Edit the value"
			placeholder="What is your Lorem Ipsum?"
			defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer in massa velit. Duis vestibulum lectus id lacinia aliquam. Aliquam erat volutpat. Donec dignissim augue eu eros blandit faucibus eu quis nulla. In hac habitasse platea dictumst. Ut egestas viverra sem, et dictum elit lacinia interdum. Vivamus accumsan pulvinar faucibus. Donec vestibulum mauris vitae sem lacinia, eget fringilla leo efficitur. In hac habitasse platea dictumst. Nullam consectetur nunc quis tortor congue imperdiet. Ut lobortis suscipit enim, in aliquet sem viverra ut. Sed finibus ex elit, quis ultricies nulla tincidunt sit amet. Maecenas gravida diam ex, vel aliquam tortor elementum et. Duis vitae ligula tristique est iaculis consequat. Nullam in ipsum turpis. Cras aliquam tellus quis turpis convallis, ut faucibus quam tincidunt."
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing
			label="Edit the value"
			placeholder="What is your Lorem Ipsum?"
			defaultValue="Lorem ipsum dolor sit amet"
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Text
			placeholder="Input a crawler name"
			label="Crawler name"
			defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi nulla augue, fermentum ac scelerisque quis, aliquet et arcu. Nullam quis sem pulvinar, venenatis nunc vel, lobortis libero"
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...E.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Textarea
			placeholder="Input a crawler name"
			label="Crawler name"
			defaultValue="Lorem ipsum dolor sit amet"
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Textarea
			label="Crawler name"
			defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi nulla augue, fermentum ac scelerisque quis, aliquet et arcu. Nullam quis sem pulvinar, venenatis nunc vel, lobortis libero"
			placeholder="Enter a description"
			onEdit={action('onEdit')}
			{...props}
		/>
	),
}`,...f.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<InlineEditing.Text
			placeholder="Input a crawler name"
			label="Crawler name"
			defaultValue="Lorem ipsum dolor sit amet"
			isEditMode={true}
			{...props}
		/>
	),
}`,...v.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => <WithControlledEditionMode {...props} />,
}`,...I.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`(props: Story) => {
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
}`,...T.parameters?.docs?.source}}};const H=Object.freeze(Object.defineProperty({__proto__:null,AsHeading:b,ControlEditionMode:I,ControlledComponent:c,Default:p,DefaultEditionMode:v,EmptyTextWithPlaceholder:d,InUse:T,IsRequired:g,LoadingMode:x,LongTextInTextarea:f,Text:u,Textarea:m,WithEllipsis:E,WithTextarea:h,__namedExportsOrder:W,default:j},Symbol.toStringTag,{value:"Module"}));export{b as A,c as C,p as D,d as E,T as I,x as L,H as S,u as T,E as W,m as a,h as b,f as c,v as d,I as e};
