import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{N as n,P as r}from"./iframe-D04KOQS_.js";import{t as i}from"./jsx-runtime-DmxQi1QM.js";import{Ot as a}from"./Enumeration-CmKxqVSy.js";import{ct as o,t as s}from"./src-DAprgrZT.js";var c=t({DefaultStory:()=>f,WithAction:()=>h,WithActionAndLink:()=>g,WithLink:()=>p,WithLinkProps:()=>m,__namedExportsOrder:()=>_,default:()=>d}),l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),s(),l=i(),r(),{action:u}=__STORYBOOK_MODULE_ACTIONS__,d={component:o,title:`Feedback/ErrorState`},f=()=>l.jsx(o,{title:`Couldn't load your data`,description:`We couldn't retrieve your data, you should try later`}),p=()=>l.jsx(o,{title:`Couldn't load your data`,description:`We couldn't retrieve your data, you should try later`,link:l.jsxs(`span`,{children:[`read more `,l.jsx(a,{href:`https://www.talend.com`,children:`here`})]})}),m=()=>l.jsx(o,{title:`Couldn't load your data`,description:`We couldn't retrieve your data, you should try later`,link:{href:`https://www.talend.com`,children:`Link built with props`}}),h=()=>l.jsx(o,{title:`Couldn't load your data`,description:`We couldn't retrieve your data, you should try later`,action:{children:`Try again`,onClick:u(`actionClicked`)}}),g=()=>l.jsx(o,{title:`Couldn't load your data`,description:`We couldn't retrieve your data, you should try later`,action:{children:`Try again`,onClick:u(`actionClicked`)},link:l.jsxs(`span`,{children:[`read more `,l.jsx(a,{href:`https://www.talend.com`,children:`here`})]})}),_=[`DefaultStory`,`WithLink`,`WithLinkProps`,`WithAction`,`WithActionAndLink`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => (
	<ErrorState
		title="Couldn't load your data"
		description="We couldn't retrieve your data, you should try later"
	/>
)`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => (
	<ErrorState
		title="Couldn't load your data"
		description="We couldn't retrieve your data, you should try later"
		link={
			<span>
				read more <Link href="https://www.talend.com">here</Link>
			</span>
		}
	/>
)`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => (
	<ErrorState
		title="Couldn't load your data"
		description="We couldn't retrieve your data, you should try later"
		link={{
			href: 'https://www.talend.com',
			children: 'Link built with props',
		}}
	/>
)`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => (
	<ErrorState
		title="Couldn't load your data"
		description="We couldn't retrieve your data, you should try later"
		action={{ children: 'Try again', onClick: action('actionClicked') }}
	/>
)`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => (
	<ErrorState
		title="Couldn't load your data"
		description="We couldn't retrieve your data, you should try later"
		action={{ children: 'Try again', onClick: action('actionClicked') }}
		link={
			<span>
				read more <Link href="https://www.talend.com">here</Link>
			</span>
		}
	/>
)`,...g.parameters?.docs?.source}}}})))()}export{p as a,g as i,c as n,m as o,h as r,v as s,f as t};