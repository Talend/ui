import{n as e,r as t}from"./rolldown-runtime-CRPlNszT.js";import{t as n}from"./jsx-runtime-L4tNkU3j.js";import{o as r,s as i}from"./react-transition-group-CsFt1Yk5.js";import{Wt as a,t as o}from"./src-C34gmjWH.js";import{$t as s,Bt as c,Gt as l,Ht as u,Jt as d,Qt as f,Tt as p,Ut as m,Vt as h,Xt as g,Yt as _,Zt as v,en as y,qt as b}from"./Enumeration-OpkEQApV.js";var x=t({StackNesting:()=>M,StackWithStackItem:()=>N,TestHorizontal:()=>O,TestHorizontalWithExplicitSpacing:()=>k,TestVertical:()=>j,__namedExportsOrder:()=>P,default:()=>w});function S({width:e}){return C.jsx(`div`,{style:{width:e,height:i.coralSizingS,borderRadius:i.coralRadiusM,background:i.coralColorAccentBackground,border:`${i.coralBorderSDashed} ${i.coralColorAccentBorder}`}})}var C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{r(),o(),g(),h(),C=n(),w={component:l,title:`Layout/Stack`,subcomponents:{StackVertical:m,StackItem:c}},T={as:{options:[...f],control:{type:`select`}},justify:{options:Object.keys(v),control:{type:`select`}},align:{options:Object.keys(d),control:{type:`select`}},gap:{options:Object.keys(s),control:{type:`select`},description:"MANDATORY. Can also be set as an object `{ x: SizeToken, y: SizeToken }`"},padding:{options:Object.keys(s),control:{type:`select`},description:"Can also be set as an object `{ x: SizeToken, y: SizeToken }` or `{top: SizeToken, left: SizeToken, right: SizeToken, bottom: SizeToken}`"},margin:{options:Object.keys(y),control:{type:`select`},description:"Can also be set as an object `{ x: SizeToken, y: SizeToken }` or `{top: SizeToken, left: SizeToken, right: SizeToken, bottom: SizeToken}`"},wrap:{options:[`nowrap`,`wrap`,`wrapReverse`],control:{type:`select`}},isFullWidth:{control:{type:`boolean`}},alignContent:{options:Object.keys(b),control:{type:`select`}},display:{options:[`block`,`inline`],control:{type:`select`}},role:{control:{type:`text`}}},E={...T,height:{options:Object.keys(_),control:{type:`select`}}},D=e=>C.jsxs(l,{...e,children:[C.jsx(S,{width:`60%`}),C.jsx(S,{width:`40%`}),C.jsx(S,{width:`100%`})]}),O=D.bind({}),O.argTypes=T,O.args={as:`div`,gap:`S`,justify:`start`,align:`start`,wrap:`nowrap`,isFullWidth:!1,alignContent:`start`,display:`block`,role:``},k=D.bind({}),k.argTypes=T,k.args={gap:{x:`S`,y:`XS`},padding:{top:0,right:`M`,bottom:`S`,left:`S`}},A=e=>C.jsxs(m,{...e,children:[C.jsx(S,{width:`60%`}),C.jsx(S,{width:`40%`}),C.jsx(S,{width:`100%`})]}),j=A.bind({}),j.argTypes=E,j.args={gap:`S`},M=()=>C.jsxs(m,{gap:`M`,as:`article`,align:`stretch`,children:[C.jsxs(l,{gap:`S`,padding:`S`,justify:`center`,align:`center`,children:[C.jsx(c,{align:`end`,grow:!0,children:C.jsxs(m,{gap:`XS`,as:`ul`,children:[C.jsx(`li`,{children:`List entry`}),C.jsx(`li`,{children:`List entry 2`}),C.jsx(`li`,{children:`List entry 3`})]})}),C.jsxs(m,{gap:`XS`,as:`ul`,children:[C.jsx(`li`,{children:`List entry`}),C.jsx(c,{align:`center`,grow:!0,as:`li`,children:`List entry 2`}),C.jsx(`li`,{children:`List entry 3`})]}),C.jsxs(m,{gap:`XS`,as:`ul`,children:[C.jsx(`li`,{children:`List entry`}),C.jsx(`li`,{children:`List entry 2`}),C.jsx(`li`,{children:`List entry 3`}),C.jsx(`li`,{children:`List entry 4`})]})]}),C.jsx(a,{}),C.jsxs(l,{gap:`XS`,justify:`center`,align:`center`,children:[C.jsx(`p`,{children:`Lorem ipsum dolor sit amet.`}),C.jsx(p,{onClick:()=>{},children:`Click here`})]})]}),N=e=>C.jsxs(m,{gap:`XS`,as:`ul`,align:`stretch`,children:[C.jsx(`li`,{children:C.jsx(S,{width:`3.75rem`})}),C.jsx(c,{...e,children:C.jsx(S,{width:`100%`})}),C.jsx(`li`,{children:C.jsx(S,{width:`5rem`})})]}),N.args={grow:!0,shrink:!1,align:`center`,overflow:`auto`,as:`li`,isFullWidth:!1},N.argTypes={grow:{control:{type:`boolean`}},shrink:{control:{type:`boolean`}},align:{options:Object.keys(d),control:{type:`select`}},overflow:{options:Object.keys(u),control:{type:`select`}},as:{options:[...f],control:{type:`select`}},isFullWidth:{control:{type:`boolean`}}},P=[`TestHorizontal`,`TestHorizontalWithExplicitSpacing`,`TestVertical`,`StackNesting`,`StackWithStackItem`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`args => (
	<StackHorizontal {...args}>
		<Block width="60%" />
		<Block width="40%" />
		<Block width="100%" />
	</StackHorizontal>
)`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`args => (
	<StackHorizontal {...args}>
		<Block width="60%" />
		<Block width="40%" />
		<Block width="100%" />
	</StackHorizontal>
)`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`args => (
	<StackVertical {...args}>
		<Block width="60%" />
		<Block width="40%" />
		<Block width="100%" />
	</StackVertical>
)`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`() => {
	return (
		<StackVertical gap="M" as="article" align="stretch">
			<StackHorizontal gap="S" padding="S" justify="center" align="center">
				<StackItem align="end" grow>
					<StackVertical gap="XS" as="ul">
						<li>List entry</li>
						<li>List entry 2</li>
						<li>List entry 3</li>
					</StackVertical>
				</StackItem>
				<StackVertical gap="XS" as="ul">
					<li>List entry</li>
					<StackItem align="center" grow as="li">
						List entry 2
					</StackItem>
					<li>List entry 3</li>
				</StackVertical>
				<StackVertical gap="XS" as="ul">
					<li>List entry</li>
					<li>List entry 2</li>
					<li>List entry 3</li>
					<li>List entry 4</li>
				</StackVertical>
			</StackHorizontal>
			<Divider />
			<StackHorizontal gap="XS" justify="center" align="center">
				<p>Lorem ipsum dolor sit amet.</p>
				<ButtonPrimary onClick={() => {}}>Click here</ButtonPrimary>
			</StackHorizontal>
		</StackVertical>
	);
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`args => {
	return (
		<StackVertical gap="XS" as="ul" align="stretch">
			<li>
				<Block width="3.75rem" />
			</li>
			<StackItem {...args}>
				<Block width="100%" />
			</StackItem>
			<li>
				<Block width="5rem" />
			</li>
		</StackVertical>
	);
}`,...N.parameters?.docs?.source}}}})))()}export{k as a,O as i,N as n,j as o,x as r,F as s,M as t};