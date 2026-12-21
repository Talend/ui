import{n as e,r as t}from"./rolldown-runtime-CRPlNszT.js";import{h as n}from"./iframe-D5Diij7_.js";import{n as r,t as i}from"./runtime-CMcCSL6H.js";import{t as a}from"./jsx-runtime-L4tNkU3j.js";import{t as o,wt as s}from"./src-C34gmjWH.js";import{C as c,Tt as l,Ut as u,sn as d}from"./Enumeration-OpkEQApV.js";var f=t({DefaultStory:()=>y,DisclosureStory:()=>b,FormDisclosureStory:()=>x,WithFunctionAsChildren:()=>C,WithoutPaddingStory:()=>S,__namedExportsOrder:()=>w,default:()=>g}),p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{i(),p=n(),o(),m=a(),r(),{action:h}=__STORYBOOK_MODULE_ACTIONS__,g={component:s,title:`Messaging/Popover`},_=()=>m.jsx(u,{gap:`S`,children:`Hello hello`}),v=p.forwardRef((e,t)=>m.jsx(l,{onClick:h(`Clicked disclosure`),...e,ref:t,children:`Open popover`})),y=()=>m.jsx(`div`,{style:{padding:`0.75rem`},children:m.jsx(s,{"aria-label":`Custom popover`,disclosure:m.jsx(v,{}),children:`Text Content`})}),y.parameters={chromatic:{disableSnapshot:!0}},b=()=>m.jsx(`div`,{style:{padding:`0.75rem`},children:m.jsx(s,{"aria-label":`Custom popover`,disclosure:m.jsx(d,{onClick:h(`Clicked disclosure`),icon:`question-filled`,children:`Open popover`}),children:`Text Content`})}),b.parameters={chromatic:{disableSnapshot:!0}},x=()=>m.jsx(`div`,{style:{padding:`0.75rem`},children:m.jsx(s,{"aria-label":`Custom popover`,disclosure:m.jsx(c.Text,{name:`text`,label:`Text enabled`}),children:`Text Content`})}),x.parameters={chromatic:{disableSnapshot:!0}},S=()=>m.jsx(`div`,{style:{padding:`0.75rem`},children:m.jsx(s,{"aria-label":`Custom popover`,disclosure:m.jsx(v,{}),isFixed:!0,hasPadding:!1,children:`Text Content without padding`})}),S.parameters={chromatic:{disableSnapshot:!0}},C=()=>m.jsx(`div`,{style:{padding:`0.75rem`},children:m.jsxs(s,{"aria-label":`Custom popover`,disclosure:m.jsx(v,{}),children:[e=>m.jsxs(u,{gap:`S`,children:[`There is some content`,m.jsx(l,{onClick:()=>e?.hide(),children:`Close Me please`})]}),m.jsx(_,{})]})}),C.parameters={chromatic:{disableSnapshot:!0}},w=[`DefaultStory`,`DisclosureStory`,`FormDisclosureStory`,`WithoutPaddingStory`,`WithFunctionAsChildren`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => (
	<div style={{ padding: '0.75rem' }}>
		<Popover aria-label="Custom popover" disclosure={<OpenPopover />}>
			Text Content
		</Popover>
	</div>
)`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`() => (
	<div style={{ padding: '0.75rem' }}>
		<Popover
			aria-label="Custom popover"
			disclosure={
				<ButtonIcon onClick={action('Clicked disclosure')} icon="question-filled">
					Open popover
				</ButtonIcon>
			}
		>
			Text Content
		</Popover>
	</div>
)`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`() => (
	<div style={{ padding: '0.75rem' }}>
		<Popover
			aria-label="Custom popover"
			disclosure={<Form.Text name="text" label="Text enabled" />}
		>
			Text Content
		</Popover>
	</div>
)`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`() => (
	<div style={{ padding: '0.75rem' }}>
		<Popover aria-label="Custom popover" disclosure={<OpenPopover />} isFixed hasPadding={false}>
			Text Content without padding
		</Popover>
	</div>
)`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`() => (
	<div style={{ padding: '0.75rem' }}>
		<Popover aria-label="Custom popover" disclosure={<OpenPopover />}>
			{(popover: PopoverStateReturn) => (
				<StackVertical gap="S">
					There is some content
					<ButtonPrimary onClick={() => popover?.hide()}>Close Me please</ButtonPrimary>
				</StackVertical>
			)}
			<EasyPopover />
		</Popover>
	</div>
)`,...C.parameters?.docs?.source}}}})))()}export{C as a,f as i,b as n,S as o,x as r,T as s,y as t};