import{n as e,r as t}from"./rolldown-runtime-CRPlNszT.js";import{h as n}from"./iframe-D5Diij7_.js";import{n as r,t as i}from"./runtime-CMcCSL6H.js";import{t as a}from"./jsx-runtime-L4tNkU3j.js";import{t as o}from"./src-C34gmjWH.js";import{Gt as s,Ut as c,a as l,an as u,rn as d,sn as f}from"./Enumeration-OpkEQApV.js";var p=t({ButtonIconSkeletons:()=>N,Default:()=>C,DefaultButtonIcon:()=>A,DefaultButtonIconFloating:()=>M,DefaultButtonIconToggle:()=>j,Floating:()=>E,Loading:()=>O,NaturalButtonProps:()=>D,Toggle:()=>w,ToggleActive:()=>T,Variations:()=>k,__namedExportsOrder:()=>P,default:()=>y}),m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{i(),m=n(),o(),h=a(),r(),{action:g}=__STORYBOOK_MODULE_ACTIONS__,_={children:`Action label`,icon:`plus`,action:g(`Button clicked`),size:`M`},v={children:{control:{type:`text`}},icon:{control:{type:`text`},description:`In regular size, it supports both Icon (legacy) and SizedIcon<"M"> names. In size "XS", it supports the legacy icon name still, and the SizedIcon<"S"> names.`},size:{options:[`XS`,`S`,`M`],control:{type:`select`},description:`optional, defaults to M`},onClick:{disabled:!0,description:`A callback function`},isLoading:{control:{type:`boolean`},description:`optional`},disabled:{control:{type:`boolean`},description:`optional`}},y={component:f,title:`Clickable/ButtonIcon`,args:_,argTypes:v},b=e=>{let{children:t,...n}=e;return h.jsx(f,{...n,children:t})},x=e=>{let{children:t,...n}=e;return h.jsx(u,{...n,children:t})},S=e=>{let{children:t,...n}=e;return h.jsx(d,{...n,children:t})},C=b.bind({}),C.args=_,C.argTypes={...v},w=x.bind({}),w.args=_,w.argTypes={...v,isActive:{control:{type:`boolean`}}},T=x.bind({}),T.argTypes={...w.argTypes},T.args={..._,isActive:!0},E=S.bind({}),E.args=_,E.argTypes={...v,size:{options:[`S`,`M`],control:{type:`select`},description:`optional, defaults to M`}},D=()=>{let[e,t]=m.useState(!1);return h.jsxs(s,{gap:`XS`,children:[h.jsx(f,{icon:`talend-send`,onClick:g(`Submitted`),type:`submit`,children:`Send message`}),h.jsx(d,{icon:`talend-zoomin`,onClick:g(`Zoomed in`),disabled:!0,children:`Zoom in`}),h.jsx(u,{icon:`talend-collapse`,onClick:()=>t(!e),isActive:e,"data-test":`test-feat-${e?`on`:`off`}`,children:`Toggle drawer`})]})},D.parameters={chromatic:{disableSnapshot:!0}},O=()=>{let[e,t]=m.useState(!1);return h.jsxs(s,{gap:`XS`,children:[h.jsx(f,{icon:`talend-send`,onClick:g(`Submitted`),type:`submit`,isLoading:!0,children:`Send message`}),h.jsx(d,{icon:`talend-zoomin`,onClick:g(`Zoomed in`),isLoading:!0,children:`Zoom in`}),h.jsx(u,{icon:`talend-collapse`,onClick:()=>t(!e),isActive:e,isLoading:!0,children:`Toggle drawer`}),h.jsx(u,{icon:`talend-collapse`,onClick:()=>t(!e),isActive:!0,isLoading:!0,children:`Toggle drawer`})]})},O.parameters={chromatic:{disableSnapshot:!0}},k=()=>h.jsxs(s,{gap:`S`,justify:`spaceBetween`,align:`stretch`,children:[h.jsxs(c,{gap:`S`,justify:`spaceAround`,align:`center`,children:[h.jsx(`p`,{children:`\xA0`}),h.jsx(`h3`,{children:`M`}),h.jsx(`h3`,{children:`S`}),h.jsx(`h3`,{children:`XS`})]}),h.jsxs(c,{gap:`S`,justify:`start`,align:`center`,children:[h.jsx(`h3`,{children:`Default`}),h.jsx(f,{icon:`plus`,onClick:g(`Clicked`),children:`Size M`}),h.jsx(f,{icon:`plus`,onClick:g(`Clicked`),size:`S`,children:`Size S`}),h.jsx(f,{size:`XS`,icon:`plus`,onClick:g(`Clicked`),children:`Size XS`})]}),h.jsxs(c,{gap:`S`,justify:`start`,align:`center`,children:[h.jsx(`h3`,{children:`Floating`}),h.jsx(d,{icon:`plus`,onClick:g(`Clicked`),children:`Size M`}),h.jsx(d,{icon:`plus`,onClick:g(`Clicked`),size:`S`,children:`Size S`})]}),h.jsxs(c,{gap:`S`,justify:`start`,align:`center`,children:[h.jsx(`h3`,{children:`Toggle-ON`}),h.jsx(u,{isActive:!0,icon:`plus`,onClick:g(`Clicked`),children:`Size M + Active`}),h.jsx(u,{isActive:!0,icon:`plus`,onClick:g(`Clicked`),size:`S`,children:`Size S + Active`})]}),h.jsxs(c,{gap:`S`,justify:`start`,align:`center`,children:[h.jsx(`h3`,{children:`Toggle-OFF`}),h.jsx(u,{isActive:!1,icon:`plus`,onClick:g(`Clicked`),children:`Size M + Inactive`}),h.jsx(u,{isActive:!1,icon:`plus`,onClick:g(`Clicked`),size:`S`,children:`Size S + Inactive`})]})]}),k.parameters={chromatic:{disableSnapshot:!0}},A=()=>h.jsxs(s,{gap:`XS`,justify:`center`,align:`center`,children:[h.jsx(f,{icon:`plus`,onClick:g(`Clicked`),children:`Size M`}),h.jsx(f,{icon:`plus`,onClick:g(`Clicked`),size:`S`,children:`Size S`}),h.jsx(f,{icon:`plus`,onClick:g(`Clicked`),size:`XS`,children:`Size XS`})]}),A.parameters={chromatic:{disableSnapshot:!0}},j=()=>h.jsxs(s,{gap:`XS`,justify:`center`,align:`center`,children:[h.jsx(u,{isActive:!1,icon:`plus`,onClick:g(`Clicked`),children:`Size M + Inactive`}),h.jsx(u,{isActive:!1,icon:`plus`,onClick:g(`Clicked`),size:`S`,children:`Size S + Inactive`}),h.jsx(u,{isActive:!0,icon:`plus`,onClick:g(`Clicked`),children:`Size M + Active`}),h.jsx(u,{isActive:!0,icon:`plus`,onClick:g(`Clicked`),size:`S`,children:`Size S + Active`})]}),j.parameters={chromatic:{disableSnapshot:!0}},M=()=>h.jsxs(s,{gap:`XS`,justify:`center`,align:`center`,children:[h.jsx(d,{icon:`plus`,onClick:g(`Clicked`),children:`Size M`}),h.jsx(d,{icon:`plus`,onClick:g(`Clicked`),size:`S`,children:`Size S`})]}),M.parameters={chromatic:{disableSnapshot:!0}},N=()=>h.jsxs(s,{gap:`XS`,align:`center`,children:[h.jsx(l,{variant:`buttonIcon`}),h.jsx(l,{variant:`buttonIcon`,size:`S`}),h.jsx(l,{variant:`buttonIcon`,size:`XS`})]}),P=[`Default`,`Toggle`,`ToggleActive`,`Floating`,`NaturalButtonProps`,`Loading`,`Variations`,`DefaultButtonIcon`,`DefaultButtonIconToggle`,`DefaultButtonIconFloating`,`ButtonIconSkeletons`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`args => {
	const { children, ...rest } = args;
	return <ButtonIcon {...rest}>{children}</ButtonIcon>;
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`args => {
	const { children, ...rest } = args;
	return <ButtonIconToggle {...rest}>{children}</ButtonIconToggle>;
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`args => {
	const { children, ...rest } = args;
	return <ButtonIconToggle {...rest}>{children}</ButtonIconToggle>;
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`args => {
	const { children, ...rest } = args;
	return <ButtonIconFloating {...rest}>{children}</ButtonIconFloating>;
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`() => {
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
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`() => {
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
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`() => (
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
)`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`() => (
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
)`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`() => (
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
)`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="XS" justify="center" align="center">
		<ButtonIconFloating icon="plus" onClick={action('Clicked')}>
			Size M
		</ButtonIconFloating>
		<ButtonIconFloating icon="plus" onClick={action('Clicked')} size="S">
			Size S
		</ButtonIconFloating>
	</StackHorizontal>
)`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="XS" align="center">
		<Skeleton variant="buttonIcon" />
		<Skeleton variant="buttonIcon" size="S" />
		<Skeleton variant="buttonIcon" size="XS" />
	</StackHorizontal>
)`,...N.parameters?.docs?.source}}}})))()}export{M as a,O as c,k as d,F as f,A as i,D as l,p as n,j as o,C as r,E as s,N as t,w as u};