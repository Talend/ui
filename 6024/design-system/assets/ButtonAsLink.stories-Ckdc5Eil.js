import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./jsx-runtime-x_iW0LEf.js";import{t as r}from"./src-D2BpvhtI.js";import{Gt as i,Ut as a,at as o,dt as s,lt as c,rt as l,st as u,un as d}from"./Enumeration-CzM-LMHW.js";import{n as f,r as p,t as m}from"./chunk-6KYCQHYJ-C9sV0dIA.js";var h=t({ButtonAsRouterLink:()=>A,ButtonAsRouterLinkVariant:()=>j,DestructiveAsLink:()=>T,PrimaryAsLink:()=>w,SecondaryAsLink:()=>E,TertiaryAsLink:()=>D,TooltipButton:()=>O,VariantComponent:()=>k,Variations:()=>M,__namedExportsOrder:()=>N,default:()=>y}),g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{p(),r(),g=n(),_={children:`Link label`,href:`./`,target:`_blank`,icon:`talend-plus`,size:`M`},v={children:{control:{type:`text`}},href:{control:{type:`text`}},target:{options:[`_blank`,`_self`,`_parent`,`_top`],control:{type:`select`},description:`optional`},icon:{control:{type:`text`},description:`optional`},size:{options:[`M`,`S`],control:{type:`select`},description:`optional (default is "M")`}},y={component:s,title:`Clickable/ButtonAsLink`,parameters:{actions:{argTypesRegex:`^on[A-Z].*`}},args:_,argTypes:v},b=e=>g.jsx(s,{...e}),x=e=>g.jsx(c,{...e}),S=e=>g.jsx(u,{...e}),C=e=>g.jsx(o,{...e}),w=b.bind({}),Object.assign(w,{args:_,argTypes:v}),T=C.bind({}),Object.assign(T,{args:_,argTypes:v}),E=x.bind({}),Object.assign(E,{args:_,argTypes:v}),D=S.bind({}),Object.assign(D,{args:_,argTypes:v}),O=e=>g.jsx(d,{title:`Relevant information about contacting the support`,children:g.jsx(s,{href:`/support`,target:`_blank`,icon:`talend-bubbles`,...e,children:`Contact support`})}),k=()=>g.jsxs(i,{gap:`S`,children:[g.jsx(l,{variant:`primary`,href:`https://talend.com`,children:`Primary Button as link`}),g.jsx(l,{variant:`destructive`,href:`https://talend.com`,children:`Destructive Button as link`}),g.jsx(l,{variant:`secondary`,href:`https://talend.com`,children:`Secondary Button as link`}),g.jsx(l,{variant:`tertiary`,href:`https://talend.com`,children:`Tertiary Button as link`})]}),A=()=>g.jsx(m,{children:g.jsx(c,{as:g.jsx(f,{to:`home`}),children:`Home`})}),j=()=>g.jsx(m,{children:g.jsx(l,{variant:`destructive`,icon:`talend-plus-circle`,as:g.jsx(f,{to:`home`}),children:`Home`})}),M=()=>g.jsxs(i,{gap:`S`,justify:`spaceBetween`,align:`stretch`,children:[g.jsxs(a,{gap:`S`,justify:`spaceAround`,align:`center`,children:[g.jsx(`p`,{children:`\xA0`}),g.jsx(`h3`,{children:`M`}),g.jsx(`h3`,{children:`S`})]}),g.jsxs(a,{gap:`S`,justify:`start`,align:`center`,children:[g.jsx(`h3`,{children:`Primary`}),g.jsx(s,{icon:`upload`,href:`/`,children:`Label`}),g.jsx(s,{icon:`upload`,href:`/`,size:`S`,children:`Label`})]}),g.jsxs(a,{gap:`S`,justify:`start`,align:`center`,children:[g.jsx(`h3`,{children:`Destructive`}),g.jsx(o,{icon:`upload`,href:`/`,children:`Label`}),g.jsx(o,{icon:`upload`,href:`/`,size:`S`,children:`Label`})]}),g.jsxs(a,{gap:`S`,justify:`start`,align:`center`,children:[g.jsx(`h3`,{children:`Secondary`}),g.jsx(c,{icon:`upload`,href:`/`,children:`Label`}),g.jsx(c,{icon:`upload`,href:`/`,size:`S`,children:`Label`})]}),g.jsxs(a,{gap:`S`,justify:`start`,align:`center`,children:[g.jsx(`h3`,{children:`Tertiary`}),g.jsx(u,{icon:`upload`,href:`/`,children:`Label`}),g.jsx(u,{icon:`upload`,href:`/`,size:`S`,children:`Label`})]})]}),N=[`PrimaryAsLink`,`DestructiveAsLink`,`SecondaryAsLink`,`TertiaryAsLink`,`TooltipButton`,`VariantComponent`,`ButtonAsRouterLink`,`ButtonAsRouterLinkVariant`,`Variations`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`args => {
	return <ButtonPrimaryAsLink {...args} />;
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`args => {
	return <ButtonDestructiveAsLink {...args} />;
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`args => {
	return <ButtonSecondaryAsLink {...args} />;
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`args => {
	return <ButtonTertiaryAsLink {...args} />;
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`(props: any) => (
	<Tooltip title="Relevant information about contacting the support">
		<ButtonPrimaryAsLink href="/support" target="_blank" icon="talend-bubbles" {...props}>
			Contact support
		</ButtonPrimaryAsLink>
	</Tooltip>
)`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="S">
		<ButtonAsLink variant="primary" href="https://talend.com">
			Primary Button as link
		</ButtonAsLink>
		<ButtonAsLink variant="destructive" href="https://talend.com">
			Destructive Button as link
		</ButtonAsLink>
		<ButtonAsLink variant="secondary" href="https://talend.com">
			Secondary Button as link
		</ButtonAsLink>
		<ButtonAsLink variant="tertiary" href="https://talend.com">
			Tertiary Button as link
		</ButtonAsLink>
	</StackHorizontal>
)`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`() => (
	<BrowserRouter>
		<ButtonSecondaryAsLink as={<Link to="home" />}>Home</ButtonSecondaryAsLink>
	</BrowserRouter>
)`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`() => (
	<BrowserRouter>
		<ButtonAsLink variant="destructive" icon="talend-plus-circle" as={<Link to="home" />}>
			Home
		</ButtonAsLink>
	</BrowserRouter>
)`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="S" justify="spaceBetween" align="stretch">
		<StackVertical gap="S" justify="spaceAround" align="center">
			<p>&nbsp;</p>
			<h3>M</h3>
			<h3>S</h3>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Primary</h3>
			<ButtonPrimaryAsLink icon="upload" href="/">
				Label
			</ButtonPrimaryAsLink>
			<ButtonPrimaryAsLink icon="upload" href="/" size="S">
				Label
			</ButtonPrimaryAsLink>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Destructive</h3>
			<ButtonDestructiveAsLink icon="upload" href="/">
				Label
			</ButtonDestructiveAsLink>
			<ButtonDestructiveAsLink icon="upload" href="/" size="S">
				Label
			</ButtonDestructiveAsLink>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Secondary</h3>
			<ButtonSecondaryAsLink icon="upload" href="/">
				Label
			</ButtonSecondaryAsLink>
			<ButtonSecondaryAsLink icon="upload" href="/" size="S">
				Label
			</ButtonSecondaryAsLink>
		</StackVertical>
		<StackVertical gap="S" justify="start" align="center">
			<h3>Tertiary</h3>
			<ButtonTertiaryAsLink icon="upload" href="/">
				Label
			</ButtonTertiaryAsLink>
			<ButtonTertiaryAsLink icon="upload" href="/" size="S">
				Label
			</ButtonTertiaryAsLink>
		</StackVertical>
	</StackHorizontal>
)`,...M.parameters?.docs?.source}}}})))()}export{w as a,O as c,P as d,T as i,k as l,A as n,E as o,j as r,D as s,h as t,M as u};