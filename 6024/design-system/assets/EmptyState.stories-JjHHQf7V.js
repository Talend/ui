import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{N as n,P as r}from"./iframe-CjhWUvma.js";import{t as i}from"./jsx-runtime-x_iW0LEf.js";import{t as a}from"./src-D2BpvhtI.js";import{Gt as o,J as s,K as c,Q as l,X as u}from"./Enumeration-CzM-LMHW.js";import{n as d,r as f,t as p}from"./chunk-6KYCQHYJ-C9sV0dIA.js";var m=t({Demo:()=>S,Large:()=>v,LargeWithLinkButton:()=>y,MediumWithAction:()=>b,Small:()=>x,Usage:()=>C,__namedExportsOrder:()=>w,default:()=>_}),h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),f(),a(),h=i(),r(),{action:g}=__STORYBOOK_MODULE_ACTIONS__,_={component:l,title:`Feedback/EmptyState`},v=()=>h.jsx(l,{title:`No preparations yet`,description:`Add a preparation to clean, format, and transform data prior to processing.`,action:{children:`Create a dataset`,onClick:()=>g(`clicked`)(),icon:`plus`,actionType:`button`},link:{href:`https://talend.com`}}),y=()=>h.jsx(p,{children:h.jsx(l,{title:`No preparations yet`,description:`Add a preparation to clean, format, and transform data prior to processing.`,action:{children:`Create a preparation`,icon:`plus`,actionType:`link`,as:h.jsx(d,{to:`/preparation/new`}),"data-feature":`Preparation empty state clicked`},link:{href:`https://talend.com`}})}),b=({illustration:e,title:t,description:n,link:r,action:i})=>h.jsx(u,{illustration:e,title:t,description:n,link:r,action:i}),b.args={illustration:`DEFAULT`,title:`No dataset yet`,description:`Add a preparation to clean, format, and transform data prior to processing.`,link:{href:`https://talend.com`,"data-feature":`Feature name`},action:{children:`Create a dataset`,onClick:()=>g(`clicked`)(),icon:`plus`,actionType:`button`}},b.argTypes={illustration:{control:{type:`select`},options:[`ACTIVITY`,`CHART`,`CHECKLIST`,`DEFAULT`,`FLASK`,`LIGHTBULB`,`MESSAGE`,`PLUG`,`ROCKET`,`SEARCH`,`SETTINGS`,`USER`,`WARNING`,`IN_PROGRESS`,`UPDATE`],description:`Define the illustration`},title:{control:{type:`text`}},description:{control:{type:`text`}},link:{control:{type:`object`},description:`Optional for Large and Medium, unavailable for Small`},action:{control:{type:`object`}}},x=()=>h.jsx(s,{title:`Create a preparation first`}),S=()=>h.jsxs(o,{gap:`XS`,align:`center`,justify:`spaceBetween`,children:[h.jsx(l,{title:`This space is empty`,description:`Any additional data here`,action:{children:`Action`,onClick:()=>g(`clicked`)(),actionType:`button`},link:{href:`https://talend.com`}}),h.jsx(u,{title:`This space is empty`,description:`Any additional data here`,link:{href:`https://talend.com`}}),h.jsx(s,{title:`This space is empty`})]}),S.parameters={chromatic:{disableSnapshot:!0}},C=e=>{switch(e.variant){case`L`:case`M`:{let{...t}=e;return h.jsx(c,{...t})}case`S`:{let{variant:t,title:n}=e;return h.jsx(c,{variant:t,title:n})}default:return h.jsx(h.Fragment,{})}},C.args={variant:`L`,title:`Title copy`,description:`Description copy`,link:{href:`https://talend.com`,"data-feature":`Feature name`},action:{children:`Action`,onClick:()=>g(`clicked`)(),actionType:`button`}},C.argTypes={variant:{options:[`L`,`M`,`S`],control:{type:`select`},description:"Used for `<EmptyState>`. Use `<EmptyStateLarge>`, `<EmptyStateMedium>` and `<EmptyStateSmall>` instead"},title:{control:{type:`text`},description:`Mandatory across variants`},description:{control:{type:`text`},description:`Mandatory for Large and Medium, unavailable for Small`},link:{control:{type:`object`},description:`Optional for Large and Medium, unavailable for Small`},action:{control:{type:`object`},description:`Optional for Large and Medium. Unavailable for Small`},illustration:{table:{disable:!0}}},w=[`Large`,`LargeWithLinkButton`,`MediumWithAction`,`Small`,`Demo`,`Usage`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => (
	<EmptyStateLarge
		title="No preparations yet"
		description="Add a preparation to clean, format, and transform data prior to processing."
		action={{
			children: 'Create a dataset',
			onClick: () => action('clicked')(),
			icon: 'plus',
			actionType: 'button',
		}}
		link={{ href: 'https://talend.com' }}
	/>
)`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => (
	<BrowserRouter>
		<EmptyStateLarge
			title="No preparations yet"
			description="Add a preparation to clean, format, and transform data prior to processing."
			action={{
				children: 'Create a preparation',
				icon: 'plus',
				actionType: 'link',
				as: <Link to="/preparation/new" />,
				'data-feature': 'Preparation empty state clicked',
			}}
			link={{ href: 'https://talend.com' }}
		/>
	</BrowserRouter>
)`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`({ illustration, title, description, link, action }: any) => {
	return (
		<EmptyStateMedium
			illustration={illustration}
			title={title}
			description={description}
			link={link}
			action={action}
		/>
	);
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`() => <EmptyStateSmall title="Create a preparation first" />`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="XS" align="center" justify="spaceBetween">
		<EmptyStateLarge
			title="This space is empty"
			description="Any additional data here"
			action={{
				children: 'Action',
				onClick: () => action('clicked')(),
				actionType: 'button',
			}}
			link={{ href: 'https://talend.com' }}
		/>
		<EmptyStateMedium
			title="This space is empty"
			description="Any additional data here"
			link={{ href: 'https://talend.com' }}
		/>
		<EmptyStateSmall title="This space is empty" />
	</StackHorizontal>
)`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`(args: EmptyStateProps) => {
	switch (args.variant) {
		case 'L': {
			const { ...rest } = args;
			return <EmptyState {...rest} />;
		}

		case 'M': {
			const { ...rest } = args;
			return <EmptyState {...rest} />;
		}

		case 'S': {
			const { variant, title } = args;
			return <EmptyState variant={variant} title={title} />;
		}

		default: {
			return <></>;
		}
	}
}`,...C.parameters?.docs?.source}}}})))()}export{b as a,T as c,y as i,m as n,x as o,v as r,C as s,S as t};