import{r as v,s as P}from"./iframe-P__SIxdb.js";import{j as t}from"./index-DvCtA7I8.js";import"./DialogBackdrop-CvRy8J7i.js";import{B as e,S as s,a as i,b as r,T as w,c as o,d as b,e as a,f as g}from"./Skeleton-CclxYZMl.js";import"./useCopyToClipboard-ByuITsm8.js";import"./index-BEN4q5of.js";import"./TalendDesignTokens-JgHEBmOa.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Q-vgQANR.js";P();const{action:n}=__STORYBOOK_MODULE_ACTIONS__,x={children:{control:{type:"text"}},onClick:{disabled:!0,description:"A callback function"},icon:{control:{type:"text"},description:'optional. In regular size, it supports both Icon (legacy) and SizedIcon<"M"> names. In small size, it only supports SizedIcon<"S"> names.'},isLoading:{control:{type:"boolean"},description:"optional"},isDropdown:{control:{type:"boolean"},description:"optional"},disabled:{control:{type:"boolean"},description:"optional"},focusable:{control:{type:"boolean"},description:"optional"},size:{options:["M","S"],control:{type:"select"},description:'optional (default is "M")'},type:{options:["button","submit","reset"],control:{type:"select"},description:'optional (default is "button")'}},K={component:e,title:"Clickable/Button",parameters:{actions:{argTypesRegex:"^on[A-Z].*"}}},T=c=>t.jsx(e,{...c}),V=c=>t.jsx(r,{...c}),L=c=>t.jsx(o,{...c}),M=c=>t.jsx(a,{...c}),l=T.bind({});l.argTypes=x;l.args={children:"Primary",onClick:n("Button clicked"),icon:"talend-plus",isLoading:!1,size:"M"};const d=V.bind({});d.argTypes=x;d.args={children:"Destructive",onClick:n("Button clicked"),icon:"talend-plus",isLoading:!1,size:"M"};const u=L.bind({});u.argTypes=x;u.args={children:"Secondary",onClick:n("Button clicked"),icon:"talend-plus",isLoading:!1,size:"M"};const p=M.bind({});p.argTypes=x;p.args={children:"Tertiary",onClick:n("Button clicked"),icon:"talend-plus",isLoading:!1,size:"M"};const S=()=>t.jsxs(s,{gap:"S",justify:"spaceBetween",align:"stretch",children:[t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Default"}),t.jsx(e,{onClick:n("Clicked"),children:"Primary M"}),t.jsx(e,{onClick:n("Clicked"),size:"S",children:"Primary S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"With icon"}),t.jsx(e,{icon:"upload",onClick:n("Clicked"),children:"Primary M"}),t.jsx(e,{onClick:n("Clicked"),size:"S",icon:"upload",children:"Primary S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"With dropdown indicator"}),t.jsx(e,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),children:"Primary M"}),t.jsx(e,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),size:"S",children:"Primary S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Disabled"}),t.jsx(e,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),disabled:!0,children:"Primary M"}),t.jsx(e,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),size:"S",disabled:!0,children:"Primary S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Loading"}),t.jsx(e,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),isLoading:!0,children:"Primary M"}),t.jsx(e,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),size:"S",isLoading:!0,children:"Primary S"})]})]});S.parameters={chromatic:{disableSnapshot:!0}};const k=()=>t.jsxs(s,{gap:"S",justify:"spaceBetween",align:"stretch",children:[t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Default"}),t.jsx(r,{onClick:n("Clicked"),children:"Destructive M"}),t.jsx(r,{onClick:n("Clicked"),size:"S",children:"Destructive S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"With icon"}),t.jsx(r,{icon:"upload",onClick:n("Clicked"),children:"Primary M"}),t.jsx(r,{icon:"upload",onClick:n("Clicked"),size:"S",children:"Primary S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"With dropdown indicator"}),t.jsx(r,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),children:"Destructive M"}),t.jsx(r,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),size:"S",children:"Destructive S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Disabled"}),t.jsx(r,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),disabled:!0,children:"Destructive M"}),t.jsx(r,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),size:"S",disabled:!0,children:"Destructive S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Loading"}),t.jsx(r,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),isLoading:!0,children:"Destructive M"}),t.jsx(r,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),size:"S",isLoading:!0,children:"Destructive S"})]})]});k.parameters={chromatic:{disableSnapshot:!0}};const y=()=>t.jsxs(s,{gap:"S",justify:"spaceBetween",align:"stretch",children:[t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Default"}),t.jsx(o,{onClick:n("Clicked"),children:"Secondary M"}),t.jsx(o,{onClick:n("Clicked"),size:"S",children:"Secondary S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"With icon"}),t.jsx(o,{icon:"upload",onClick:n("Clicked"),children:"Primary M"}),t.jsx(o,{icon:"upload",onClick:n("Clicked"),size:"S",children:"Primary S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"With dropdown indicator"}),t.jsx(o,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),children:"Secondary M"}),t.jsx(o,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),size:"S",children:"Secondary S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Disabled"}),t.jsx(o,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),disabled:!0,children:"Secondary M"}),t.jsx(o,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),size:"S",disabled:!0,children:"Secondary S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Loading"}),t.jsx(o,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),isLoading:!0,children:"Secondary M"}),t.jsx(o,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),size:"S",isLoading:!0,children:"Secondary S"})]})]});y.parameters={chromatic:{disableSnapshot:!0}};const h=()=>t.jsxs(s,{gap:"S",justify:"spaceBetween",align:"stretch",children:[t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Default"}),t.jsx(a,{onClick:n("Clicked"),children:"Tertiary M"}),t.jsx(a,{onClick:n("Clicked"),size:"S",children:"Tertiary S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"With icon"}),t.jsx(a,{icon:"upload",onClick:n("Clicked"),children:"Primary M"}),t.jsx(a,{icon:"upload",onClick:n("Clicked"),size:"S",children:"Primary S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"With dropdown indicator"}),t.jsx(a,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),children:"Tertiary M"}),t.jsx(a,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),size:"S",children:"Tertiary S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Disabled"}),t.jsx(a,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),disabled:!0,children:"Tertiary M"}),t.jsx(a,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),size:"S",disabled:!0,children:"Tertiary S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Loading"}),t.jsx(a,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),isLoading:!0,children:"Tertiary M"}),t.jsx(a,{icon:"upload",isDropdown:!0,onClick:n("Clicked"),size:"S",isLoading:!0,children:"Tertiary S"})]})]});h.parameters={chromatic:{disableSnapshot:!0}};const j=()=>t.jsxs(s,{gap:"XS",children:[t.jsx(b,{variant:"button"}),t.jsx(b,{variant:"button",size:"S"})]}),m=c=>t.jsx(w,{title:"Relevant information about contacting the support",children:t.jsx(e,{onClick:n("I have been clicked"),icon:"talend-bubbles",...c,children:"Contact support"})}),B={render:c=>{const[z,f]=v.useState(!1);return t.jsx(w,{title:"Relevant description of the basic button",children:t.jsx(e,{icon:"talend-check",isLoading:z,onClick:()=>{f(!0),setTimeout(()=>f(!1),3e3)},...c,children:"Async call to action"})})},parameters:{chromatic:{disableSnapshot:!0}}},C=()=>t.jsxs(s,{gap:"S",justify:"spaceBetween",align:"stretch",children:[t.jsxs(i,{gap:"S",justify:"spaceAround",align:"center",children:[t.jsx("p",{children:" "}),t.jsx("h3",{children:"M"}),t.jsx("h3",{children:"S"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Primary"}),t.jsx(e,{icon:"upload",onClick:n("Clicked"),isDropdown:!0,children:"Label"}),t.jsx(e,{icon:"upload",onClick:n("Clicked"),size:"S",isDropdown:!0,children:"Label"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Destructive"}),t.jsx(r,{icon:"upload",onClick:n("Clicked"),isDropdown:!0,children:"Label"}),t.jsx(r,{icon:"upload",onClick:n("Clicked"),size:"S",isDropdown:!0,children:"Label"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Secondary"}),t.jsx(o,{icon:"upload",onClick:n("Clicked"),isDropdown:!0,children:"Label"}),t.jsx(o,{icon:"upload",onClick:n("Clicked"),size:"S",isDropdown:!0,children:"Label"})]}),t.jsxs(i,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Tertiary"}),t.jsx(a,{icon:"upload",onClick:n("Clicked"),isDropdown:!0,children:"Label"}),t.jsx(a,{icon:"upload",onClick:n("Clicked"),size:"S",isDropdown:!0,children:"Label"})]})]});C.parameters={chromatic:{disableSnapshot:!0}};const D=()=>t.jsxs(s,{gap:"S",children:[t.jsx(g,{variant:"primary",onClick:n("Clicked"),children:"Primary Button"}),t.jsx(g,{variant:"destructive",onClick:n("Clicked"),children:"Destructive Button"}),t.jsx(g,{variant:"secondary",onClick:n("Clicked"),children:"Secondary Button"}),t.jsx(g,{variant:"tertiary",onClick:n("Clicked"),children:"Tertiary Button"})]}),N=["Primary","Destructive","Secondary","Tertiary","PrimaryVariations","DestructiveVariations","SecondaryVariations","TertiaryVariations","SkeletonButton","TooltipButton","Loading","Variations","VariantComponent"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`args => {
	return <ButtonPrimary {...args} />;
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`args => {
	return <ButtonDestructive {...args} />;
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`args => {
	return <ButtonSecondary {...args} />;
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`args => {
	return <ButtonTertiary {...args} />;
}`,...p.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="S" justify="spaceBetween" align="stretch">
		<StackVertical gap="S" justify="start" align="center">
			<h3>Default</h3>
			<ButtonPrimary onClick={action('Clicked')}>Primary M</ButtonPrimary>
			<ButtonPrimary onClick={action('Clicked')} size="S">
				Primary S
			</ButtonPrimary>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>With icon</h3>
			<ButtonPrimary icon="upload" onClick={action('Clicked')}>
				Primary M
			</ButtonPrimary>
			<ButtonPrimary onClick={action('Clicked')} size="S" icon="upload">
				Primary S
			</ButtonPrimary>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>With dropdown indicator</h3>
			<ButtonPrimary icon="upload" isDropdown onClick={action('Clicked')}>
				Primary M
			</ButtonPrimary>
			<ButtonPrimary icon="upload" isDropdown onClick={action('Clicked')} size="S">
				Primary S
			</ButtonPrimary>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Disabled</h3>
			<ButtonPrimary icon="upload" isDropdown onClick={action('Clicked')} disabled>
				Primary M
			</ButtonPrimary>
			<ButtonPrimary icon="upload" isDropdown onClick={action('Clicked')} size="S" disabled>
				Primary S
			</ButtonPrimary>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Loading</h3>
			<ButtonPrimary icon="upload" isDropdown onClick={action('Clicked')} isLoading>
				Primary M
			</ButtonPrimary>
			<ButtonPrimary icon="upload" isDropdown onClick={action('Clicked')} size="S" isLoading>
				Primary S
			</ButtonPrimary>
		</StackVertical>
	</StackHorizontal>
)`,...S.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="S" justify="spaceBetween" align="stretch">
		<StackVertical gap="S" justify="start" align="center">
			<h3>Default</h3>
			<ButtonDestructive onClick={action('Clicked')}>Destructive M</ButtonDestructive>
			<ButtonDestructive onClick={action('Clicked')} size="S">
				Destructive S
			</ButtonDestructive>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>With icon</h3>
			<ButtonDestructive icon="upload" onClick={action('Clicked')}>
				Primary M
			</ButtonDestructive>
			<ButtonDestructive icon="upload" onClick={action('Clicked')} size="S">
				Primary S
			</ButtonDestructive>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>With dropdown indicator</h3>
			<ButtonDestructive icon="upload" isDropdown onClick={action('Clicked')}>
				Destructive M
			</ButtonDestructive>
			<ButtonDestructive icon="upload" isDropdown onClick={action('Clicked')} size="S">
				Destructive S
			</ButtonDestructive>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Disabled</h3>
			<ButtonDestructive icon="upload" isDropdown onClick={action('Clicked')} disabled>
				Destructive M
			</ButtonDestructive>
			<ButtonDestructive icon="upload" isDropdown onClick={action('Clicked')} size="S" disabled>
				Destructive S
			</ButtonDestructive>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Loading</h3>
			<ButtonDestructive icon="upload" isDropdown onClick={action('Clicked')} isLoading>
				Destructive M
			</ButtonDestructive>
			<ButtonDestructive icon="upload" isDropdown onClick={action('Clicked')} size="S" isLoading>
				Destructive S
			</ButtonDestructive>
		</StackVertical>
	</StackHorizontal>
)`,...k.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="S" justify="spaceBetween" align="stretch">
		<StackVertical gap="S" justify="start" align="center">
			<h3>Default</h3>
			<ButtonSecondary onClick={action('Clicked')}>Secondary M</ButtonSecondary>
			<ButtonSecondary onClick={action('Clicked')} size="S">
				Secondary S
			</ButtonSecondary>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>With icon</h3>
			<ButtonSecondary icon="upload" onClick={action('Clicked')}>
				Primary M
			</ButtonSecondary>
			<ButtonSecondary icon="upload" onClick={action('Clicked')} size="S">
				Primary S
			</ButtonSecondary>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>With dropdown indicator</h3>
			<ButtonSecondary icon="upload" isDropdown onClick={action('Clicked')}>
				Secondary M
			</ButtonSecondary>
			<ButtonSecondary icon="upload" isDropdown onClick={action('Clicked')} size="S">
				Secondary S
			</ButtonSecondary>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Disabled</h3>
			<ButtonSecondary icon="upload" isDropdown onClick={action('Clicked')} disabled>
				Secondary M
			</ButtonSecondary>
			<ButtonSecondary icon="upload" isDropdown onClick={action('Clicked')} size="S" disabled>
				Secondary S
			</ButtonSecondary>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Loading</h3>
			<ButtonSecondary icon="upload" isDropdown onClick={action('Clicked')} isLoading>
				Secondary M
			</ButtonSecondary>
			<ButtonSecondary icon="upload" isDropdown onClick={action('Clicked')} size="S" isLoading>
				Secondary S
			</ButtonSecondary>
		</StackVertical>
	</StackHorizontal>
)`,...y.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="S" justify="spaceBetween" align="stretch">
		<StackVertical gap="S" justify="start" align="center">
			<h3>Default</h3>
			<ButtonTertiary onClick={action('Clicked')}>Tertiary M</ButtonTertiary>
			<ButtonTertiary onClick={action('Clicked')} size="S">
				Tertiary S
			</ButtonTertiary>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>With icon</h3>
			<ButtonTertiary icon="upload" onClick={action('Clicked')}>
				Primary M
			</ButtonTertiary>
			<ButtonTertiary icon="upload" onClick={action('Clicked')} size="S">
				Primary S
			</ButtonTertiary>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>With dropdown indicator</h3>
			<ButtonTertiary icon="upload" isDropdown onClick={action('Clicked')}>
				Tertiary M
			</ButtonTertiary>
			<ButtonTertiary icon="upload" isDropdown onClick={action('Clicked')} size="S">
				Tertiary S
			</ButtonTertiary>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Disabled</h3>
			<ButtonTertiary icon="upload" isDropdown onClick={action('Clicked')} disabled>
				Tertiary M
			</ButtonTertiary>
			<ButtonTertiary icon="upload" isDropdown onClick={action('Clicked')} size="S" disabled>
				Tertiary S
			</ButtonTertiary>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Loading</h3>
			<ButtonTertiary icon="upload" isDropdown onClick={action('Clicked')} isLoading>
				Tertiary M
			</ButtonTertiary>
			<ButtonTertiary icon="upload" isDropdown onClick={action('Clicked')} size="S" isLoading>
				Tertiary S
			</ButtonTertiary>
		</StackVertical>
	</StackHorizontal>
)`,...h.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`() => {
	return (
		<StackHorizontal gap="XS">
			<Skeleton variant="button" />
			<Skeleton variant="button" size="S" />
		</StackHorizontal>
	);
}`,...j.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(props: Story<BaseButtonProps<AvailableSizes>>) => (
	<Tooltip title="Relevant information about contacting the support">
		<ButtonPrimary onClick={action('I have been clicked')} icon="talend-bubbles" {...props}>
			Contact support
		</ButtonPrimary>
	</Tooltip>
)`,...m.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
	render: (props: Story<BaseButtonProps<AvailableSizes>>) => {
		// eslint-disable-next-line react-hooks/rules-of-hooks
		const [loading, isLoading] = useState(false);
		return (
			<Tooltip title="Relevant description of the basic button">
				<ButtonPrimary
					icon="talend-check"
					isLoading={loading}
					onClick={() => {
						isLoading(true);
						setTimeout(() => isLoading(false), 3000);
					}}
					{...props}
				>
					Async call to action
				</ButtonPrimary>
			</Tooltip>
		);
	},
	parameters: {
		chromatic: { disableSnapshot: true },
	},
}`,...B.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="S" justify="spaceBetween" align="stretch">
		<StackVertical gap="S" justify="spaceAround" align="center">
			<p>&nbsp;</p>
			<h3>M</h3>
			<h3>S</h3>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Primary</h3>
			<ButtonPrimary icon="upload" onClick={action('Clicked')} isDropdown>
				Label
			</ButtonPrimary>
			<ButtonPrimary icon="upload" onClick={action('Clicked')} size="S" isDropdown>
				Label
			</ButtonPrimary>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Destructive</h3>
			<ButtonDestructive icon="upload" onClick={action('Clicked')} isDropdown>
				Label
			</ButtonDestructive>
			<ButtonDestructive icon="upload" onClick={action('Clicked')} size="S" isDropdown>
				Label
			</ButtonDestructive>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Secondary</h3>
			<ButtonSecondary icon="upload" onClick={action('Clicked')} isDropdown>
				Label
			</ButtonSecondary>
			<ButtonSecondary icon="upload" onClick={action('Clicked')} size="S" isDropdown>
				Label
			</ButtonSecondary>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Tertiary</h3>
			<ButtonTertiary icon="upload" onClick={action('Clicked')} isDropdown>
				Label
			</ButtonTertiary>
			<ButtonTertiary icon="upload" onClick={action('Clicked')} size="S" isDropdown>
				Label
			</ButtonTertiary>
		</StackVertical>
	</StackHorizontal>
)`,...C.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="S">
		<Button variant="primary" onClick={action('Clicked')}>
			Primary Button
		</Button>
		<Button variant="destructive" onClick={action('Clicked')}>
			Destructive Button
		</Button>
		<Button variant="secondary" onClick={action('Clicked')}>
			Secondary Button
		</Button>
		<Button variant="tertiary" onClick={action('Clicked')}>
			Tertiary Button
		</Button>
	</StackHorizontal>
)`,...D.parameters?.docs?.source}}};export{d as Destructive,k as DestructiveVariations,B as Loading,l as Primary,S as PrimaryVariations,u as Secondary,y as SecondaryVariations,j as SkeletonButton,p as Tertiary,h as TertiaryVariations,m as TooltipButton,D as VariantComponent,C as Variations,N as __namedExportsOrder,K as default};
