import{n as e,r as t}from"./rolldown-runtime-CRPlNszT.js";import{t as n}from"./jsx-runtime-L4tNkU3j.js";import{t as r}from"./src-C34gmjWH.js";import{Ot as i,wn as a}from"./Enumeration-OpkEQApV.js";import{n as o,r as s,t as c}from"./chunk-6KYCQHYJ-BMJtfiVG.js";var l=t({Default:()=>f,Disabled:()=>h,External:()=>g,MultiLines:()=>m,RouterLinkStory:()=>v,TargetBlank:()=>_,Usage:()=>y,WithIcon:()=>p,__namedExportsOrder:()=>b,default:()=>d}),u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{s(),r(),u=n(),d={component:i,title:`Clickable/Link`,argTypes:{icon:{control:{type:`select`},options:[`information-filled`,`talend-tdp-colored`,`talend-tmc-colored`]},href:{control:{type:`text`}},disabled:{control:{type:`boolean`}}}},f=e=>u.jsx(i,{href:`#`,...e,children:`Link example`}),p=e=>u.jsx(i,{href:`#`,icon:`information-filled`,...e,children:`Link example`}),m=e=>u.jsx(i,{href:`https://www.talend.com`,target:`_blank`,icon:`information-filled`,...e,children:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras ac facilisis massa. Morbi et massa nulla. Nulla vitae hendrerit diam. Aenean eu sem libero. Integer vitae quam rutrum orci maximus imperdiet non sed lacus. Suspendisse ac est ac turpis luctus viverra. Proin tristique accumsan eleifend. Mauris at nibh aliquet, blandit turpis quis, scelerisque eros. Cras semper risus at felis convallis, ullamcorper rutrum augue ullamcorper. Donec malesuada felis tortor, vel porttitor tortor tincidunt at. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.`}),h=e=>u.jsx(i,{href:`#`,icon:`information-filled`,disabled:!0,...e,children:`Link example`}),g=e=>u.jsx(i,{href:`https://www.talend.com`,...e,children:`talend.com`}),_=e=>u.jsx(i,{href:`#`,target:`_blank`,...e,children:`Link example`}),v=()=>u.jsx(c,{children:u.jsx(i,{as:u.jsx(o,{to:`/documentation`}),icon:`information-filled`,children:`Documentation`})}),y=e=>u.jsx(i,{...e}),y.args={icon:`talend-info-circle`,children:`Help`,href:`https://help.talend.com`,disabled:!1,hideExternalIcon:!1},y.argTypes={icon:{description:`Link icon before text as illustration`,control:{type:`select`,options:[``].concat(a.getCurrentIconIds())}},href:{description:`Link reference`,control:{type:`text`}},hideExternalIcon:{description:`Button has hidden text`,control:{type:`boolean`}},as:{description:"Polymorphic prop to give this style to a button. `string` `ReactComponentType`.",control:!1}},b=[`Default`,`WithIcon`,`MultiLines`,`Disabled`,`External`,`TargetBlank`,`RouterLinkStory`,`Usage`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`(props: LinkProps) => (
	<Link href="#" {...props}>
		Link example
	</Link>
)`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`(props: Story<LinkProps>) => (
	<Link href="#" icon="information-filled" {...props}>
		Link example
	</Link>
)`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`(props: Story<LinkProps>) => (
	<Link href="https://www.talend.com" target="_blank" icon="information-filled" {...props}>
		Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras ac facilisis massa. Morbi et massa
		nulla. Nulla vitae hendrerit diam. Aenean eu sem libero. Integer vitae quam rutrum orci maximus
		imperdiet non sed lacus. Suspendisse ac est ac turpis luctus viverra. Proin tristique accumsan
		eleifend. Mauris at nibh aliquet, blandit turpis quis, scelerisque eros. Cras semper risus at
		felis convallis, ullamcorper rutrum augue ullamcorper. Donec malesuada felis tortor, vel
		porttitor tortor tincidunt at. Pellentesque habitant morbi tristique senectus et netus et
		malesuada fames ac turpis egestas.
	</Link>
)`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`(props: Story<LinkProps>) => (
	<Link href="#" icon="information-filled" disabled {...props}>
		Link example
	</Link>
)`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`(props: Story<LinkProps>) => (
	<Link href="https://www.talend.com" {...props}>
		talend.com
	</Link>
)`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`(props: Story<LinkProps>) => (
	<Link href="#" target="_blank" {...props}>
		Link example
	</Link>
)`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => (
	<BrowserRouter>
		<Link as={<RouterLink to="/documentation" />} icon="information-filled">
			Documentation
		</Link>
	</BrowserRouter>
)`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(args: any) => <Link {...args} />`,...y.parameters?.docs?.source}}}})))()}export{m as a,y as c,l as i,p as l,h as n,v as o,g as r,_ as s,f as t,x as u};