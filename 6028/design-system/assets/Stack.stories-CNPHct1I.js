import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./jsx-runtime-DmxQi1QM.js";import{c as r,s as i}from"./Transition-CvVEZ0e7.js";import{$t as a,Bt as o,Gt as s,Ht as c,Jt as l,Qt as u,Tt as d,Ut as f,Vt as p,Xt as m,Yt as h,Zt as g,en as _,qt as v}from"./Enumeration-CmKxqVSy.js";import{Wt as y,t as b}from"./src-DAprgrZT.js";var x=t({StackNesting:()=>M,StackWithStackItem:()=>N,TestHorizontal:()=>O,TestHorizontalWithExplicitSpacing:()=>k,TestVertical:()=>j,__namedExportsOrder:()=>P,default:()=>w});function S({width:e}){return C.jsx(`div`,{style:{width:e,height:r.coralSizingS,borderRadius:r.coralRadiusM,background:r.coralColorAccentBackground,border:`${r.coralBorderSDashed} ${r.coralColorAccentBorder}`}})}var C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{i(),b(),m(),p(),C=n(),w={component:s,title:`Layout/Stack`,subcomponents:{StackVertical:f,StackItem:o}},T={as:{options:[...u],control:{type:`select`}},justify:{options:Object.keys(g),control:{type:`select`}},align:{options:Object.keys(l),control:{type:`select`}},gap:{options:Object.keys(a),control:{type:`select`},description:"MANDATORY. Can also be set as an object `{ x: SizeToken, y: SizeToken }`"},padding:{options:Object.keys(a),control:{type:`select`},description:"Can also be set as an object `{ x: SizeToken, y: SizeToken }` or `{top: SizeToken, left: SizeToken, right: SizeToken, bottom: SizeToken}`"},margin:{options:Object.keys(_),control:{type:`select`},description:"Can also be set as an object `{ x: SizeToken, y: SizeToken }` or `{top: SizeToken, left: SizeToken, right: SizeToken, bottom: SizeToken}`"},wrap:{options:[`nowrap`,`wrap`,`wrapReverse`],control:{type:`select`}},isFullWidth:{control:{type:`boolean`}},alignContent:{options:Object.keys(v),control:{type:`select`}},display:{options:[`block`,`inline`],control:{type:`select`}},role:{control:{type:`text`}}},E={...T,height:{options:Object.keys(h),control:{type:`select`}}},D=e=>C.jsxs(s,{...e,children:[C.jsx(S,{width:`60%`}),C.jsx(S,{width:`40%`}),C.jsx(S,{width:`100%`})]}),O=D.bind({}),O.argTypes=T,O.args={as:`div`,gap:`S`,justify:`start`,align:`start`,wrap:`nowrap`,isFullWidth:!1,alignContent:`start`,display:`block`,role:``},k=D.bind({}),k.argTypes=T,k.args={gap:{x:`S`,y:`XS`},padding:{top:0,right:`M`,bottom:`S`,left:`S`}},A=e=>C.jsxs(f,{...e,children:[C.jsx(S,{width:`60%`}),C.jsx(S,{width:`40%`}),C.jsx(S,{width:`100%`})]}),j=A.bind({}),j.argTypes=E,j.args={gap:`S`},M=()=>C.jsxs(f,{gap:`M`,as:`article`,align:`stretch`,children:[C.jsxs(s,{gap:`S`,padding:`S`,justify:`center`,align:`center`,children:[C.jsx(o,{align:`end`,grow:!0,children:C.jsxs(f,{gap:`XS`,as:`ul`,children:[C.jsx(`li`,{children:`List entry`}),C.jsx(`li`,{children:`List entry 2`}),C.jsx(`li`,{children:`List entry 3`})]})}),C.jsxs(f,{gap:`XS`,as:`ul`,children:[C.jsx(`li`,{children:`List entry`}),C.jsx(o,{align:`center`,grow:!0,as:`li`,children:`List entry 2`}),C.jsx(`li`,{children:`List entry 3`})]}),C.jsxs(f,{gap:`XS`,as:`ul`,children:[C.jsx(`li`,{children:`List entry`}),C.jsx(`li`,{children:`List entry 2`}),C.jsx(`li`,{children:`List entry 3`}),C.jsx(`li`,{children:`List entry 4`})]})]}),C.jsx(y,{}),C.jsxs(s,{gap:`XS`,justify:`center`,align:`center`,children:[C.jsx(`p`,{children:`Lorem ipsum dolor sit amet.`}),C.jsx(d,{onClick:()=>{},children:`Click here`})]})]}),N=e=>C.jsxs(f,{gap:`XS`,as:`ul`,align:`stretch`,children:[C.jsx(`li`,{children:C.jsx(S,{width:`3.75rem`})}),C.jsx(o,{...e,children:C.jsx(S,{width:`100%`})}),C.jsx(`li`,{children:C.jsx(S,{width:`5rem`})})]}),N.args={grow:!0,shrink:!1,align:`center`,overflow:`auto`,as:`li`,isFullWidth:!1},N.argTypes={grow:{control:{type:`boolean`}},shrink:{control:{type:`boolean`}},align:{options:Object.keys(l),control:{type:`select`}},overflow:{options:Object.keys(c),control:{type:`select`}},as:{options:[...u],control:{type:`select`}},isFullWidth:{control:{type:`boolean`}}},P=[`TestHorizontal`,`TestHorizontalWithExplicitSpacing`,`TestVertical`,`StackNesting`,`StackWithStackItem`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`args => (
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