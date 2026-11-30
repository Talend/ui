import{j as t}from"./index-DvCtA7I8.js";import"./DialogBackdrop-CvRy8J7i.js";import{s as j,a as k,d as s,t as h,u as c,S as m,v as x,w as u,x as z,y}from"./Skeleton-CclxYZMl.js";import"./iframe-P__SIxdb.js";import"./useCopyToClipboard-ByuITsm8.js";import"./index-BEN4q5of.js";import"./TalendDesignTokens-JgHEBmOa.js";const X={title:"Feedback/Skeleton",component:j},B=e=>t.jsx(x,{...e}),v=e=>t.jsx(u,{...e}),H=e=>t.jsx(h,{...e}),I=e=>t.jsx(c,{...e}),M=e=>t.jsx(y,{...e}),b=e=>t.jsx(z,{...e}),a=B.bind({});a.args={size:"M"};a.argTypes={size:{options:["M","S"],control:{type:"select"},description:'optional (default is "M")'}};const r=v.bind({});r.args={size:"M"};r.argTypes={size:{options:["M","S","XS"],control:{type:"select"},description:'optional (default is "M")'}};const n=H.bind({});n.args={size:"L"};n.argTypes={size:{options:["L","M","S"],control:{type:"select"},description:'optional (default is "L")'},width:{options:["100","XL","L","M","S","XS"],control:{type:"select"},description:"optional"}};const o=I.bind({});o.args={size:"M"};o.argTypes={size:{options:["M","S"],control:{type:"select"},description:'optional (default is "M")'},width:{options:["100","XL","L","M","S","XS"],control:{type:"select"},description:"optional"}};const i=M.bind({});i.args={isCircle:!0,height:"3rem",width:"20%"};const l=b.bind({}),S=()=>t.jsxs(m,{gap:"XS",align:"center",children:[t.jsx(x,{}),t.jsx(x,{size:"S"})]}),p=()=>t.jsxs(m,{gap:"XS",align:"center",children:[t.jsx(u,{}),t.jsx(u,{size:"S"}),t.jsx(u,{size:"XS"})]}),d=()=>t.jsxs(k,{gap:"XS",align:"stretch",children:[t.jsx(s,{variant:"heading"}),t.jsx(s,{variant:"paragraph"}),t.jsxs(k,{gap:"XS",padding:{y:"XS",x:0},children:[t.jsx(s,{variant:"heading",size:"M"}),t.jsx(s,{variant:"paragraph"}),t.jsx(s,{variant:"paragraph"}),t.jsx(s,{variant:"button"})]})]}),g=()=>t.jsxs(k,{gap:"XS",align:"stretch",children:[t.jsx(h,{}),t.jsxs(k,{gap:"XXS",children:[t.jsx(c,{}),t.jsx(c,{}),t.jsx(c,{})]}),t.jsxs(m,{gap:"XS",justify:"end",children:[t.jsx("div",{style:{width:"50%"}}),t.jsxs(m,{gap:"XS",align:"center",children:[t.jsx(c,{size:"S"}),t.jsx(x,{})]})]})]}),f=["SkeletonButtonStory","SkeletonButtonIconStory","SkeletonHeadingStory","SkeletonParagraphStory","SkeletonSizedStory","SkeletonInputStory","SkeletonButtons","SkeletonButtonIcons","ButtonVariants","CompositionExample"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`args => {
	return <SkeletonButton {...args} />;
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`args => {
	return <SkeletonButtonIcon {...args} />;
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`args => {
	return <SkeletonHeading {...args} />;
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`args => {
	return <SkeletonParagraph {...args} />;
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`args => {
	return <SkeletonSized {...args} />;
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`args => {
	return <SkeletonInput {...args} />;
}`,...l.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="XS" align="center">
		<SkeletonButton />
		<SkeletonButton size="S" />
	</StackHorizontal>
)`,...S.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="XS" align="center">
		<SkeletonButtonIcon />
		<SkeletonButtonIcon size="S" />
		<SkeletonButtonIcon size="XS" />
	</StackHorizontal>
)`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="XS" align="stretch">
		<Skeleton variant="heading" />
		<Skeleton variant="paragraph" />
		<StackVertical gap="XS" padding={{ y: 'XS', x: 0 }}>
			<Skeleton variant="heading" size="M" />
			<Skeleton variant="paragraph" />
			<Skeleton variant="paragraph" />
			<Skeleton variant="button" />
		</StackVertical>
	</StackVertical>
)`,...d.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="XS" align="stretch">
		<SkeletonHeading />
		<StackVertical gap="XXS">
			<SkeletonParagraph />
			<SkeletonParagraph />
			<SkeletonParagraph />
		</StackVertical>
		<StackHorizontal gap="XS" justify="end">
			<div style={{ width: '50%' }} />
			<StackHorizontal gap="XS" align="center">
				<SkeletonParagraph size="S" />
				<SkeletonButton />
			</StackHorizontal>
		</StackHorizontal>
	</StackVertical>
)`,...g.parameters?.docs?.source}}};const E=Object.freeze(Object.defineProperty({__proto__:null,ButtonVariants:d,CompositionExample:g,SkeletonButtonIconStory:r,SkeletonButtonIcons:p,SkeletonButtonStory:a,SkeletonButtons:S,SkeletonHeadingStory:n,SkeletonInputStory:l,SkeletonParagraphStory:o,SkeletonSizedStory:i,__namedExportsOrder:f,default:X},Symbol.toStringTag,{value:"Module"}));export{d as B,g as C,E as S,a,r as b,n as c,o as d,l as e,i as f};
