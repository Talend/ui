import{r as x,s as f}from"./iframe-BKbu-a3j.js";import{j as t}from"./index-DtpqkA6i.js";import"./DialogBackdrop-ZRFkTL_5.js";import{l as c,S as d,d as v,m as u,n as o,a as C}from"./Skeleton-DZaLf0Tv.js";import"./useCopyToClipboard-CpF5MEHv.js";import"./index-CXxfuOr6.js";import"./TalendDesignTokens-JgHEBmOa.js";f();const{action:n}=__STORYBOOK_MODULE_ACTIONS__,B={children:"Action label",icon:"plus",action:n("Button clicked"),size:"M"},j={children:{control:{type:"text"}},icon:{control:{type:"text"},description:'In regular size, it supports both Icon (legacy) and SizedIcon<"M"> names. In size "XS", it supports the legacy icon name still, and the SizedIcon<"S"> names.'},size:{options:["XS","S","M"],control:{type:"select"},description:"optional, defaults to M"},onClick:{disabled:!0,description:"A callback function"},isLoading:{control:{type:"boolean"},description:"optional"},disabled:{control:{type:"boolean"},description:"optional"}},A={component:c,title:"Clickable/ButtonIcon",args:B,argTypes:j},b=e=>{const{children:i,...I}=e;return t.jsx(c,{...I,children:i})},T=e=>{const{children:i,...I}=e;return t.jsx(o,{...I,children:i})},y=e=>{const{children:i,...I}=e;return t.jsx(u,{...I,children:i})},a=b.bind({});a.args=B;a.argTypes={...j};const s=T.bind({});s.args=B;s.argTypes={...j,isActive:{control:{type:"boolean"}}};const l=T.bind({});l.argTypes={...s.argTypes};l.args={...B,isActive:!0};const r=y.bind({});r.args=B;r.argTypes={...j,size:{options:["S","M"],control:{type:"select"},description:"optional, defaults to M"}};const g=()=>{const[e,i]=x.useState(!1);return t.jsxs(d,{gap:"XS",children:[t.jsx(c,{icon:"talend-send",onClick:n("Submitted"),type:"submit",children:"Send message"}),t.jsx(u,{icon:"talend-zoomin",onClick:n("Zoomed in"),disabled:!0,children:"Zoom in"}),t.jsx(o,{icon:"talend-collapse",onClick:()=>i(!e),isActive:e,"data-test":`test-feat-${e?"on":"off"}`,children:"Toggle drawer"})]})};g.parameters={chromatic:{disableSnapshot:!0}};const p=()=>{const[e,i]=x.useState(!1);return t.jsxs(d,{gap:"XS",children:[t.jsx(c,{icon:"talend-send",onClick:n("Submitted"),type:"submit",isLoading:!0,children:"Send message"}),t.jsx(u,{icon:"talend-zoomin",onClick:n("Zoomed in"),isLoading:!0,children:"Zoom in"}),t.jsx(o,{icon:"talend-collapse",onClick:()=>i(!e),isActive:e,isLoading:!0,children:"Toggle drawer"}),t.jsx(o,{icon:"talend-collapse",onClick:()=>i(!e),isActive:!0,isLoading:!0,children:"Toggle drawer"})]})};p.parameters={chromatic:{disableSnapshot:!0}};const S=()=>t.jsxs(d,{gap:"S",justify:"spaceBetween",align:"stretch",children:[t.jsxs(C,{gap:"S",justify:"spaceAround",align:"center",children:[t.jsx("p",{children:" "}),t.jsx("h3",{children:"M"}),t.jsx("h3",{children:"S"}),t.jsx("h3",{children:"XS"})]}),t.jsxs(C,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Default"}),t.jsx(c,{icon:"plus",onClick:n("Clicked"),children:"Size M"}),t.jsx(c,{icon:"plus",onClick:n("Clicked"),size:"S",children:"Size S"}),t.jsx(c,{size:"XS",icon:"plus",onClick:n("Clicked"),children:"Size XS"})]}),t.jsxs(C,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Floating"}),t.jsx(u,{icon:"plus",onClick:n("Clicked"),children:"Size M"}),t.jsx(u,{icon:"plus",onClick:n("Clicked"),size:"S",children:"Size S"})]}),t.jsxs(C,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Toggle-ON"}),t.jsx(o,{isActive:!0,icon:"plus",onClick:n("Clicked"),children:"Size M + Active"}),t.jsx(o,{isActive:!0,icon:"plus",onClick:n("Clicked"),size:"S",children:"Size S + Active"})]}),t.jsxs(C,{gap:"S",justify:"start",align:"center",children:[t.jsx("h3",{children:"Toggle-OFF"}),t.jsx(o,{isActive:!1,icon:"plus",onClick:n("Clicked"),children:"Size M + Inactive"}),t.jsx(o,{isActive:!1,icon:"plus",onClick:n("Clicked"),size:"S",children:"Size S + Inactive"})]})]});S.parameters={chromatic:{disableSnapshot:!0}};const k=()=>t.jsxs(d,{gap:"XS",justify:"center",align:"center",children:[t.jsx(c,{icon:"plus",onClick:n("Clicked"),children:"Size M"}),t.jsx(c,{icon:"plus",onClick:n("Clicked"),size:"S",children:"Size S"}),t.jsx(c,{icon:"plus",onClick:n("Clicked"),size:"XS",children:"Size XS"})]});k.parameters={chromatic:{disableSnapshot:!0}};const m=()=>t.jsxs(d,{gap:"XS",justify:"center",align:"center",children:[t.jsx(o,{isActive:!1,icon:"plus",onClick:n("Clicked"),children:"Size M + Inactive"}),t.jsx(o,{isActive:!1,icon:"plus",onClick:n("Clicked"),size:"S",children:"Size S + Inactive"}),t.jsx(o,{isActive:!0,icon:"plus",onClick:n("Clicked"),children:"Size M + Active"}),t.jsx(o,{isActive:!0,icon:"plus",onClick:n("Clicked"),size:"S",children:"Size S + Active"})]});m.parameters={chromatic:{disableSnapshot:!0}};const h=()=>t.jsxs(d,{gap:"XS",justify:"center",align:"center",children:[t.jsx(u,{icon:"plus",onClick:n("Clicked"),children:"Size M"}),t.jsx(u,{icon:"plus",onClick:n("Clicked"),size:"S",children:"Size S"})]});h.parameters={chromatic:{disableSnapshot:!0}};const z=()=>t.jsxs(d,{gap:"XS",align:"center",children:[t.jsx(v,{variant:"buttonIcon"}),t.jsx(v,{variant:"buttonIcon",size:"S"}),t.jsx(v,{variant:"buttonIcon",size:"XS"})]}),F=["Default","Toggle","ToggleActive","Floating","NaturalButtonProps","Loading","Variations","DefaultButtonIcon","DefaultButtonIconToggle","DefaultButtonIconFloating","ButtonIconSkeletons"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`args => {
	const { children, ...rest } = args;
	return <ButtonIcon {...rest}>{children}</ButtonIcon>;
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`args => {
	const { children, ...rest } = args;
	return <ButtonIconToggle {...rest}>{children}</ButtonIconToggle>;
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`args => {
	const { children, ...rest } = args;
	return <ButtonIconToggle {...rest}>{children}</ButtonIconToggle>;
}`,...l.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`args => {
	const { children, ...rest } = args;
	return <ButtonIconFloating {...rest}>{children}</ButtonIconFloating>;
}`,...r.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
	const [isActive, setActive] = useState<boolean>(false);
	return (
		<StackHorizontal gap="XS">
			<ButtonIcon icon="talend-send" onClick={action('Submitted')} type="submit">
				Send message
			</ButtonIcon>
			<ButtonIconFloating icon="talend-zoomin" onClick={action('Zoomed in')} disabled>
				Zoom in
			</ButtonIconFloating>
			<ButtonIconToggle
				icon="talend-collapse"
				onClick={() => setActive(!isActive)}
				isActive={isActive}
				data-test={\`test-feat-\${isActive ? 'on' : 'off'}\`}
			>
				Toggle drawer
			</ButtonIconToggle>
		</StackHorizontal>
	);
}`,...g.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
	const [isActive, setActive] = useState<boolean>(false);
	return (
		<StackHorizontal gap="XS">
			<ButtonIcon icon="talend-send" onClick={action('Submitted')} type="submit" isLoading>
				Send message
			</ButtonIcon>
			<ButtonIconFloating icon="talend-zoomin" onClick={action('Zoomed in')} isLoading>
				Zoom in
			</ButtonIconFloating>
			<ButtonIconToggle
				icon="talend-collapse"
				onClick={() => setActive(!isActive)}
				isActive={isActive}
				isLoading
			>
				Toggle drawer
			</ButtonIconToggle>
			<ButtonIconToggle
				icon="talend-collapse"
				onClick={() => setActive(!isActive)}
				isActive
				isLoading
			>
				Toggle drawer
			</ButtonIconToggle>
		</StackHorizontal>
	);
}`,...p.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="S" justify="spaceBetween" align="stretch">
		<StackVertical gap="S" justify="spaceAround" align="center">
			<p>&nbsp;</p>
			<h3>M</h3>
			<h3>S</h3>
			<h3>XS</h3>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Default</h3>
			<ButtonIcon icon="plus" onClick={action('Clicked')}>
				Size M
			</ButtonIcon>
			<ButtonIcon icon="plus" onClick={action('Clicked')} size="S">
				Size S
			</ButtonIcon>
			<ButtonIcon size="XS" icon="plus" onClick={action('Clicked')}>
				Size XS
			</ButtonIcon>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Floating</h3>
			<ButtonIconFloating icon="plus" onClick={action('Clicked')}>
				Size M
			</ButtonIconFloating>
			<ButtonIconFloating icon="plus" onClick={action('Clicked')} size="S">
				Size S
			</ButtonIconFloating>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Toggle-ON</h3>
			<ButtonIconToggle isActive icon="plus" onClick={action('Clicked')}>
				Size M + Active
			</ButtonIconToggle>
			<ButtonIconToggle isActive icon="plus" onClick={action('Clicked')} size="S">
				Size S + Active
			</ButtonIconToggle>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Toggle-OFF</h3>
			<ButtonIconToggle isActive={false} icon="plus" onClick={action('Clicked')}>
				Size M + Inactive
			</ButtonIconToggle>
			<ButtonIconToggle isActive={false} icon="plus" onClick={action('Clicked')} size="S">
				Size S + Inactive
			</ButtonIconToggle>
		</StackVertical>
	</StackHorizontal>
)`,...S.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="XS" justify="center" align="center">
		<ButtonIcon icon="plus" onClick={action('Clicked')}>
			Size M
		</ButtonIcon>
		<ButtonIcon icon="plus" onClick={action('Clicked')} size="S">
			Size S
		</ButtonIcon>
		<ButtonIcon icon="plus" onClick={action('Clicked')} size="XS">
			Size XS
		</ButtonIcon>
	</StackHorizontal>
)`,...k.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="XS" justify="center" align="center">
		<ButtonIconToggle isActive={false} icon="plus" onClick={action('Clicked')}>
			Size M + Inactive
		</ButtonIconToggle>
		<ButtonIconToggle isActive={false} icon="plus" onClick={action('Clicked')} size="S">
			Size S + Inactive
		</ButtonIconToggle>

		<ButtonIconToggle isActive icon="plus" onClick={action('Clicked')}>
			Size M + Active
		</ButtonIconToggle>
		<ButtonIconToggle isActive icon="plus" onClick={action('Clicked')} size="S">
			Size S + Active
		</ButtonIconToggle>
	</StackHorizontal>
)`,...m.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="XS" justify="center" align="center">
		<ButtonIconFloating icon="plus" onClick={action('Clicked')}>
			Size M
		</ButtonIconFloating>
		<ButtonIconFloating icon="plus" onClick={action('Clicked')} size="S">
			Size S
		</ButtonIconFloating>
	</StackHorizontal>
)`,...h.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="XS" align="center">
		<Skeleton variant="buttonIcon" />
		<Skeleton variant="buttonIcon" size="S" />
		<Skeleton variant="buttonIcon" size="XS" />
	</StackHorizontal>
)`,...z.parameters?.docs?.source}}};const O=Object.freeze(Object.defineProperty({__proto__:null,ButtonIconSkeletons:z,Default:a,DefaultButtonIcon:k,DefaultButtonIconFloating:h,DefaultButtonIconToggle:m,Floating:r,Loading:p,NaturalButtonProps:g,Toggle:s,ToggleActive:l,Variations:S,__namedExportsOrder:F,default:A},Symbol.toStringTag,{value:"Module"}));export{z as B,k as D,r as F,p as L,g as N,O as S,s as T,S as V,m as a,h as b,a as c};
