import{j as t}from"./index-DtpqkA6i.js";import"./DialogBackdrop-ZRFkTL_5.js";import{W as a,a as s,z as o,X as c,Y as l,A as m,Z as d}from"./Skeleton-DZaLf0Tv.js";import"./iframe-BKbu-a3j.js";import"./useCopyToClipboard-CpF5MEHv.js";import"./index-CXxfuOr6.js";import"./TalendDesignTokens-JgHEBmOa.js";import{B as h,L as v}from"./chunk-6KYCQHYJ-C6hlHVoJ.js";const L={component:a,title:"Messaging/InlineMessage"},e=()=>t.jsxs(s,{gap:"XS",children:[t.jsx(o,{title:"Lorem ipsum",link:{href:"https://talend.com",children:"Learn more"},description:"dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."}),t.jsx(c,{title:"Lorem ipsum",link:{href:"https://talend.com",children:"Learn more"},description:"dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."}),t.jsx(l,{title:"Lorem ipsum",link:{href:"https://talend.com",children:"Learn more"},description:"dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."}),t.jsx(m,{title:"Lorem ipsum",link:{href:"https://talend.com",children:"Learn more"},description:"dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."}),t.jsx(d,{title:"Lorem ipsum",link:{href:"https://talend.com",children:"Learn more"},description:"dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."})]});e.parameters={chromatic:{disableSnapshot:!0}};const i=()=>t.jsxs(s,{gap:"XS",children:[t.jsx(o,{title:"Lorem ipsum",withBackground:!0,link:{href:"https://talend.com",children:"Learn more"},description:"dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."}),t.jsx(c,{title:"Lorem ipsum",withBackground:!0,link:{href:"https://talend.com",children:"Learn more"},description:"dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."}),t.jsx(l,{title:"Lorem ipsum",withBackground:!0,link:{href:"https://talend.com",children:"Learn more"},description:"dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."}),t.jsx(m,{title:"Lorem ipsum",withBackground:!0,link:{href:"https://talend.com",children:"Learn more"},description:"dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."}),t.jsx(d,{title:"Lorem ipsum",withBackground:!0,link:{href:"https://talend.com",children:"Learn more"},description:"dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."})]});i.parameters={chromatic:{disableSnapshot:!0}};const k=p=>{const{variant:u="information",...g}=p;return t.jsx(a,{...g,variant:u})},n=k.bind({});n.args={variant:"information",title:"Lorem ipsum",description:"dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."};const r=()=>t.jsx(h,{children:t.jsx(a,{withBackground:!0,description:"Inline message with a Router Link",variant:"information",link:{as:t.jsx(v,{to:"/documentation"}),children:"See more"}})}),I=["DefaultDemo","BackgroundDemo","Variant","WithRouterLink"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="XS">
		<InlineMessageInformation
			title="Lorem ipsum"
			link={{ href: 'https://talend.com', children: 'Learn more' }}
			description="dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."
		/>
		<InlineMessageSuccess
			title="Lorem ipsum"
			link={{ href: 'https://talend.com', children: 'Learn more' }}
			description="dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."
		/>
		<InlineMessageWarning
			title="Lorem ipsum"
			link={{ href: 'https://talend.com', children: 'Learn more' }}
			description="dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."
		/>
		<InlineMessageDestructive
			title="Lorem ipsum"
			link={{ href: 'https://talend.com', children: 'Learn more' }}
			description="dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."
		/>
		<InlineMessageBeta
			title="Lorem ipsum"
			link={{ href: 'https://talend.com', children: 'Learn more' }}
			description="dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."
		/>
	</StackVertical>
)`,...e.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="XS">
		<InlineMessageInformation
			title="Lorem ipsum"
			withBackground
			link={{ href: 'https://talend.com', children: 'Learn more' }}
			description="dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."
		/>
		<InlineMessageSuccess
			title="Lorem ipsum"
			withBackground
			link={{ href: 'https://talend.com', children: 'Learn more' }}
			description="dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."
		/>
		<InlineMessageWarning
			title="Lorem ipsum"
			withBackground
			link={{ href: 'https://talend.com', children: 'Learn more' }}
			description="dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."
		/>
		<InlineMessageDestructive
			title="Lorem ipsum"
			withBackground
			link={{ href: 'https://talend.com', children: 'Learn more' }}
			description="dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."
		/>
		<InlineMessageBeta
			title="Lorem ipsum"
			withBackground
			link={{ href: 'https://talend.com', children: 'Learn more' }}
			description="dolor sit amet, consectetur adipiscing elit. Integer gravida orci lacus, vel convallis enim tposuere ac."
		/>
	</StackVertical>
)`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`args => {
	const { variant = 'information', ...rest } = args;
	return <InlineMessage {...rest} variant={variant} />;
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => (
	<BrowserRouter>
		<InlineMessage
			withBackground
			description="Inline message with a Router Link"
			variant="information"
			link={{
				as: <RouterLink to="/documentation" />,
				children: 'See more',
			}}
		/>
	</BrowserRouter>
)`,...r.parameters?.docs?.source}}};const R=Object.freeze(Object.defineProperty({__proto__:null,BackgroundDemo:i,DefaultDemo:e,Variant:n,WithRouterLink:r,__namedExportsOrder:I,default:L},Symbol.toStringTag,{value:"Module"}));export{i as B,e as D,R as S,n as V,r as W};
