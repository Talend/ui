import{r as u,s as v}from"./iframe-P__SIxdb.js";import{j as t}from"./index-DvCtA7I8.js";import{P as n}from"./DialogBackdrop-CvRy8J7i.js";import{l as x,F as h,a as l,B as d}from"./Skeleton-CclxYZMl.js";import"./useCopyToClipboard-ByuITsm8.js";import"./index-BEN4q5of.js";import"./TalendDesignTokens-JgHEBmOa.js";v();const{action:c}=__STORYBOOK_MODULE_ACTIONS__,C={component:n,title:"Messaging/Popover"},S=()=>t.jsx(l,{gap:"S",children:"Hello hello"}),p=u.forwardRef((i,m)=>t.jsx(d,{onClick:c("Clicked disclosure"),...i,ref:m,children:"Open popover"})),e=()=>t.jsx("div",{style:{padding:"0.75rem"},children:t.jsx(n,{"aria-label":"Custom popover",disclosure:t.jsx(p,{}),children:"Text Content"})});e.parameters={chromatic:{disableSnapshot:!0}};const o=()=>t.jsx("div",{style:{padding:"0.75rem"},children:t.jsx(n,{"aria-label":"Custom popover",disclosure:t.jsx(x,{onClick:c("Clicked disclosure"),icon:"question-filled",children:"Open popover"}),children:"Text Content"})});o.parameters={chromatic:{disableSnapshot:!0}};const r=()=>t.jsx("div",{style:{padding:"0.75rem"},children:t.jsx(n,{"aria-label":"Custom popover",disclosure:t.jsx(h.Text,{name:"text",label:"Text enabled"}),children:"Text Content"})});r.parameters={chromatic:{disableSnapshot:!0}};const s=()=>t.jsx("div",{style:{padding:"0.75rem"},children:t.jsx(n,{"aria-label":"Custom popover",disclosure:t.jsx(p,{}),isFixed:!0,hasPadding:!1,children:"Text Content without padding"})});s.parameters={chromatic:{disableSnapshot:!0}};const a=()=>t.jsx("div",{style:{padding:"0.75rem"},children:t.jsxs(n,{"aria-label":"Custom popover",disclosure:t.jsx(p,{}),children:[i=>t.jsxs(l,{gap:"S",children:["There is some content",t.jsx(d,{onClick:()=>i?.hide(),children:"Close Me please"})]}),t.jsx(S,{})]})});a.parameters={chromatic:{disableSnapshot:!0}};const P=["DefaultStory","DisclosureStory","FormDisclosureStory","WithoutPaddingStory","WithFunctionAsChildren"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => (
	<div style={{ padding: '0.75rem' }}>
		<Popover aria-label="Custom popover" disclosure={<OpenPopover />}>
			Text Content
		</Popover>
	</div>
)`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => (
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
)`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => (
	<div style={{ padding: '0.75rem' }}>
		<Popover
			aria-label="Custom popover"
			disclosure={<Form.Text name="text" label="Text enabled" />}
		>
			Text Content
		</Popover>
	</div>
)`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => (
	<div style={{ padding: '0.75rem' }}>
		<Popover aria-label="Custom popover" disclosure={<OpenPopover />} isFixed hasPadding={false}>
			Text Content without padding
		</Popover>
	</div>
)`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => (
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
)`,...a.parameters?.docs?.source}}};const _=Object.freeze(Object.defineProperty({__proto__:null,DefaultStory:e,DisclosureStory:o,FormDisclosureStory:r,WithFunctionAsChildren:a,WithoutPaddingStory:s,__namedExportsOrder:P,default:C},Symbol.toStringTag,{value:"Module"}));export{e as D,r as F,_ as S,s as W,o as a,a as b};
