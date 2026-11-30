import{j as t}from"./index-DvCtA7I8.js";import{B as m,L as u}from"./chunk-OB3PAWPO-Cjwnx9YJ.js";import"./DialogBackdrop-CvRy8J7i.js";import{L as r,I as d}from"./Skeleton-CclxYZMl.js";import"./iframe-P__SIxdb.js";import"./useCopyToClipboard-ByuITsm8.js";import"./index-BEN4q5of.js";import"./TalendDesignTokens-JgHEBmOa.js";import"./index-Q-vgQANR.js";import"./preload-helper-PPVm8Dsz.js";const q={component:r,title:"Clickable/Link",argTypes:{icon:{control:{type:"select"},options:["information-filled","talend-tdp-colored","talend-tmc-colored"]},href:{control:{type:"text"}},disabled:{control:{type:"boolean"}}}},o=e=>t.jsx(r,{href:"#",...e,children:"Link example"}),a=e=>t.jsx(r,{href:"#",icon:"information-filled",...e,children:"Link example"}),i=e=>t.jsx(r,{href:"https://www.talend.com",target:"_blank",icon:"information-filled",...e,children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras ac facilisis massa. Morbi et massa nulla. Nulla vitae hendrerit diam. Aenean eu sem libero. Integer vitae quam rutrum orci maximus imperdiet non sed lacus. Suspendisse ac est ac turpis luctus viverra. Proin tristique accumsan eleifend. Mauris at nibh aliquet, blandit turpis quis, scelerisque eros. Cras semper risus at felis convallis, ullamcorper rutrum augue ullamcorper. Donec malesuada felis tortor, vel porttitor tortor tincidunt at. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas."}),n=e=>t.jsx(r,{href:"#",icon:"information-filled",disabled:!0,...e,children:"Link example"}),c=e=>t.jsx(r,{href:"https://www.talend.com",...e,children:"talend.com"}),l=e=>t.jsx(r,{href:"#",target:"_blank",...e,children:"Link example"}),p=()=>t.jsx(m,{children:t.jsx(r,{as:t.jsx(u,{to:"/documentation"}),icon:"information-filled",children:"Documentation"})}),s=e=>t.jsx(r,{...e});s.args={icon:"talend-info-circle",children:"Help",href:"https://help.talend.com",disabled:!1,hideExternalIcon:!1};s.argTypes={icon:{description:"Link icon before text as illustration",control:{type:"select",options:[""].concat(d.getCurrentIconIds())}},href:{description:"Link reference",control:{type:"text"}},hideExternalIcon:{description:"Button has hidden text",control:{type:"boolean"}},as:{description:"Polymorphic prop to give this style to a button. `string` `ReactComponentType`.",control:!1}};const v=["Default","WithIcon","MultiLines","Disabled","External","TargetBlank","RouterLinkStory","Usage"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(props: LinkProps) => (
	<Link href="#" {...props}>
		Link example
	</Link>
)`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`(props: Story<LinkProps>) => (
	<Link href="#" icon="information-filled" {...props}>
		Link example
	</Link>
)`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`(props: Story<LinkProps>) => (
	<Link href="https://www.talend.com" target="_blank" icon="information-filled" {...props}>
		Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras ac facilisis massa. Morbi et massa
		nulla. Nulla vitae hendrerit diam. Aenean eu sem libero. Integer vitae quam rutrum orci maximus
		imperdiet non sed lacus. Suspendisse ac est ac turpis luctus viverra. Proin tristique accumsan
		eleifend. Mauris at nibh aliquet, blandit turpis quis, scelerisque eros. Cras semper risus at
		felis convallis, ullamcorper rutrum augue ullamcorper. Donec malesuada felis tortor, vel
		porttitor tortor tincidunt at. Pellentesque habitant morbi tristique senectus et netus et
		malesuada fames ac turpis egestas.
	</Link>
)`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`(props: Story<LinkProps>) => (
	<Link href="#" icon="information-filled" disabled {...props}>
		Link example
	</Link>
)`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(props: Story<LinkProps>) => (
	<Link href="https://www.talend.com" {...props}>
		talend.com
	</Link>
)`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`(props: Story<LinkProps>) => (
	<Link href="#" target="_blank" {...props}>
		Link example
	</Link>
)`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => (
	<BrowserRouter>
		<Link as={<RouterLink to="/documentation" />} icon="information-filled">
			Documentation
		</Link>
	</BrowserRouter>
)`,...p.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"(args: any) => <Link {...args} />",...s.parameters?.docs?.source}}};export{o as Default,n as Disabled,c as External,i as MultiLines,p as RouterLinkStory,l as TargetBlank,s as Usage,a as WithIcon,v as __namedExportsOrder,q as default};
