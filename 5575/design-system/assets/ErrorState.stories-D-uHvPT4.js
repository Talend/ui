import{n as e,r as t}from"./rolldown-runtime-CRPlNszT.js";import{n,t as r}from"./runtime-CMcCSL6H.js";import{t as i}from"./jsx-runtime-L4tNkU3j.js";import{ct as a,t as o}from"./src-C34gmjWH.js";import{Ot as s}from"./Enumeration-OpkEQApV.js";var c=t({DefaultStory:()=>f,WithAction:()=>h,WithActionAndLink:()=>g,WithLink:()=>p,WithLinkProps:()=>m,__namedExportsOrder:()=>_,default:()=>d}),l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{r(),o(),l=i(),n(),{action:u}=__STORYBOOK_MODULE_ACTIONS__,d={component:a,title:`Feedback/ErrorState`},f=()=>l.jsx(a,{title:`Couldn't load your data`,description:`We couldn't retrieve your data, you should try later`}),p=()=>l.jsx(a,{title:`Couldn't load your data`,description:`We couldn't retrieve your data, you should try later`,link:l.jsxs(`span`,{children:[`read more `,l.jsx(s,{href:`https://www.talend.com`,children:`here`})]})}),m=()=>l.jsx(a,{title:`Couldn't load your data`,description:`We couldn't retrieve your data, you should try later`,link:{href:`https://www.talend.com`,children:`Link built with props`}}),h=()=>l.jsx(a,{title:`Couldn't load your data`,description:`We couldn't retrieve your data, you should try later`,action:{children:`Try again`,onClick:u(`actionClicked`)}}),g=()=>l.jsx(a,{title:`Couldn't load your data`,description:`We couldn't retrieve your data, you should try later`,action:{children:`Try again`,onClick:u(`actionClicked`)},link:l.jsxs(`span`,{children:[`read more `,l.jsx(s,{href:`https://www.talend.com`,children:`here`})]})}),_=[`DefaultStory`,`WithLink`,`WithLinkProps`,`WithAction`,`WithActionAndLink`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => (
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