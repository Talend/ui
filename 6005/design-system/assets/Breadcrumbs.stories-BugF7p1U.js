import{j as t}from"./index-DtpqkA6i.js";import{B as s,L as o}from"./chunk-6KYCQHYJ-C6hlHVoJ.js";import{K as r}from"./DialogBackdrop-ZRFkTL_5.js";import"./Skeleton-DZaLf0Tv.js";import"./iframe-BKbu-a3j.js";import"./useCopyToClipboard-CpF5MEHv.js";import"./index-CXxfuOr6.js";import"./TalendDesignTokens-JgHEBmOa.js";const i={component:r,title:"Navigation/Breadcrumbs"},e=()=>t.jsx(r,{items:[{label:"Link example",href:"/"},{label:"Label",href:"/here"}]}),a=()=>t.jsx(r,{items:[{label:"Link example",href:"/"},{label:"Link example",href:"/here"},{label:"Link example",href:"/there",target:"_blank"},{label:"Link example",href:"/away"},{label:"Link example that is much too long and should create an ellipsis if all is well",href:"/more"},{label:"Label",href:"/here"}]}),n=()=>t.jsx(s,{children:t.jsx(r,{items:[{label:"Link example",as:t.jsx(o,{to:"/documentation"})},{label:"Other Link example",as:t.jsx(o,{to:"/documentation"})}]})}),l=()=>t.jsx(s,{children:t.jsx(r,{items:[{label:"Link example with a label that is too long",as:t.jsx(o,{to:"/documentation"})},{label:"Link example with a label that is still too long",as:t.jsx(o,{to:"/documentation"})},{label:"Link example with a label that is yet again too long",href:"/documentation"},{label:"Link example with a label that is still and forever too long",href:"/documentation"}]})}),m=["Basic","Advanced","Usage","FullWidth"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => (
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
)`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => (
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
)`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => (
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
)`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => (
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
)`,...l.parameters?.docs?.source}}};const k=Object.freeze(Object.defineProperty({__proto__:null,Advanced:a,Basic:e,FullWidth:l,Usage:n,__namedExportsOrder:m,default:i},Symbol.toStringTag,{value:"Module"}));export{a as A,e as B,l as F,k as S,n as U};
