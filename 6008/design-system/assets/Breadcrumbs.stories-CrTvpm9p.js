import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./jsx-runtime-x_iW0LEf.js";import{mt as r,t as i}from"./src-D2BpvhtI.js";import{n as a,r as o,t as s}from"./chunk-6KYCQHYJ-C9sV0dIA.js";var c=t({Advanced:()=>f,Basic:()=>d,FullWidth:()=>m,Usage:()=>p,__namedExportsOrder:()=>h,default:()=>u}),l,u,d,f,p,m,h;function g(){return(g=e((()=>{o(),i(),l=n(),u={component:r,title:`Navigation/Breadcrumbs`},d=()=>l.jsx(r,{items:[{label:`Link example`,href:`/`},{label:`Label`,href:`/here`}]}),f=()=>l.jsx(r,{items:[{label:`Link example`,href:`/`},{label:`Link example`,href:`/here`},{label:`Link example`,href:`/there`,target:`_blank`},{label:`Link example`,href:`/away`},{label:`Link example that is much too long and should create an ellipsis if all is well`,href:`/more`},{label:`Label`,href:`/here`}]}),p=()=>l.jsx(s,{children:l.jsx(r,{items:[{label:`Link example`,as:l.jsx(a,{to:`/documentation`})},{label:`Other Link example`,as:l.jsx(a,{to:`/documentation`})}]})}),m=()=>l.jsx(s,{children:l.jsx(r,{items:[{label:`Link example with a label that is too long`,as:l.jsx(a,{to:`/documentation`})},{label:`Link example with a label that is still too long`,as:l.jsx(a,{to:`/documentation`})},{label:`Link example with a label that is yet again too long`,href:`/documentation`},{label:`Link example with a label that is still and forever too long`,href:`/documentation`}]})}),h=[`Basic`,`Advanced`,`Usage`,`FullWidth`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => (
	<Breadcrumbs
		items={[
			{
				label: 'Link example',
				href: '/',
			},
			{
				label: 'Label',
				href: '/here',
			},
		]}
	/>
)`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => (
	<Breadcrumbs
		items={[
			{
				label: 'Link example',
				href: '/',
			},
			{
				label: 'Link example',
				href: '/here',
			},
			{
				label: 'Link example',
				href: '/there',
				target: '_blank',
			},
			{
				label: 'Link example',
				href: '/away',
			},
			{
				label: 'Link example that is much too long and should create an ellipsis if all is well',
				href: '/more',
			},
			{
				label: 'Label',
				href: '/here',
			},
		]}
	/>
)`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => (
	<BrowserRouter>
		<Breadcrumbs
			items={[
				{
					label: 'Link example',
					as: <Link to="/documentation" />,
				},
				{
					label: 'Other Link example',
					as: <Link to="/documentation" />,
				},
			]}
		/>
	</BrowserRouter>
)`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => (
	<BrowserRouter>
		<Breadcrumbs
			items={[
				{
					label: 'Link example with a label that is too long',
					as: <Link to="/documentation" />,
				},
				{
					label: 'Link example with a label that is still too long',
					as: <Link to="/documentation" />,
				},
				{
					label: 'Link example with a label that is yet again too long',
					href: '/documentation',
				},
				{
					label: 'Link example with a label that is still and forever too long',
					href: '/documentation',
				},
			]}
		/>
	</BrowserRouter>
)`,...m.parameters?.docs?.source}}}})))()}export{p as a,m as i,d as n,g as o,c as r,f as t};