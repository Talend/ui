import{s as m}from"./iframe-P__SIxdb.js";import{j as i}from"./index-DvCtA7I8.js";import"./DialogBackdrop-CvRy8J7i.js";import{T as n,B as l}from"./Skeleton-CclxYZMl.js";import"./useCopyToClipboard-ByuITsm8.js";import"./index-BEN4q5of.js";import"./TalendDesignTokens-JgHEBmOa.js";m();const{action:d}=__STORYBOOK_MODULE_ACTIONS__,u={component:n,title:"Messaging/Tooltip"},e=p=>i.jsx(n,{...p,children:i.jsx(l,{onClick:d("clicked"),children:"Lorem ipsum"})}),c={title:"Relevant information about this basic button"},t={args:{...c,placement:"top"},render:e,parameters:{chromatic:{disableSnapshot:!0}}},r={args:{...c,placement:"right"},render:e,parameters:{chromatic:{disableSnapshot:!0}}},o={args:{...c,placement:"bottom"},render:e,parameters:{chromatic:{disableSnapshot:!0}}},a={args:{...c,placement:"left"},render:e,parameters:{chromatic:{disableSnapshot:!0}}},s={args:{title:"Meaningful description"},argTypes:{title:{description:"Tooltip content giving context to the disclosure"}},render:e},g=["render","Top","Right","Bottom","Left","Usage"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`(props: StoryFn<typeof Tooltip>) => (
	<Tooltip {...props}>
		<ButtonPrimary onClick={action('clicked')}>Lorem ipsum</ButtonPrimary>
	</Tooltip>
)`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{ args: { ...defaultProps, placement: 'top' }, render, parameters: { chromatic: { disableSnapshot: true } } }",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{ args: { ...defaultProps, placement: 'right' }, render, parameters: { chromatic: { disableSnapshot: true } } }",...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{ args: { ...defaultProps, placement: 'bottom' }, render, parameters: { chromatic: { disableSnapshot: true } } }",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{ args: { ...defaultProps, placement: 'left' }, render, parameters: { chromatic: { disableSnapshot: true } } }",...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
	args: {
		title: 'Meaningful description',
	},
	argTypes: {
		title: {
			description: 'Tooltip content giving context to the disclosure',
		},
	},
	render,
}`,...s.parameters?.docs?.source}}};const P=Object.freeze(Object.defineProperty({__proto__:null,Bottom:o,Left:a,Right:r,Top:t,Usage:s,__namedExportsOrder:g,default:u,render:e},Symbol.toStringTag,{value:"Module"}));export{o as B,a as L,r as R,P as S,t as T,s as U};
