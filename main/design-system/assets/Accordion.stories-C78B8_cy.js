import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./jsx-runtime-x_iW0LEf.js";import{I as r,Kt as i,Ot as a,t as o}from"./src-D2BpvhtI.js";import{Ut as s}from"./Enumeration-CzM-LMHW.js";var c=t({AccordionWrapper:()=>v,DisabledPanel:()=>m,GroupOfSimplePanels:()=>y,SimpleCollapsiblePanel:()=>f,SmallPanel:()=>h,StatusCollapsiblePanel:()=>p,WithActions:()=>_,WithMetadata:()=>g,__namedExportsOrder:()=>b,default:()=>u}),l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{o(),l=n(),u={component:i,title:`Navigation/Accordion`},d=()=>l.jsx(`p`,{children:`Quisque efficitur, magna sit amet tempor malesuada, orci mauris vestibulum enim, quis gravida est urna et ipsum. Nunc rutrum, magna id fermentum dignissim, magna sem volutpat risus, ut ultrices ipsum lacus vitae sapien. Curabitur sodales risus ac nibh efficitur, dapibus posuere ipsum bibendum. Proin erat ipsum, tempus in aliquet sed, auctor id sem. Maecenas ultrices, magna vitae pretium condimentum, ipsum lectus hendrerit est, a ultrices lacus odio in mi. Phasellus accumsan diam in metus dictum ultrices. In hac habitasse platea dictumst. Curabitur vestibulum vitae libero sit amet blandit. Nulla bibendum sollicitudin dolor at vehicula. Morbi quis viverra velit, eget ornare velit. Praesent porttitor sagittis nulla non vehicula. u`}),f=e=>l.jsx(`div`,{style:{maxWidth:`50rem`,marginLeft:`auto`,marginRight:`auto`,padding:`1.875rem`},children:l.jsx(a,{...e,children:l.jsx(d,{})})}),f.args={id:`simple-panel`,title:`simple panel`},f.argTypes={id:{control:{type:`text`}},title:{control:{type:`text`}},status:{control:{type:`select`},options:[`successful`,`failed`,`inProgress`,`warning`,`canceled`]},disabled:{control:{type:`boolean`}}},p=()=>l.jsxs(`div`,{style:{maxWidth:`50rem`,marginLeft:`auto`,marginRight:`auto`,padding:`1.875rem`},children:[l.jsx(a,{status:`successful`,children:l.jsx(d,{})}),l.jsx(a,{status:`failed`,children:l.jsx(d,{})}),l.jsx(a,{status:`inProgress`,children:l.jsx(d,{})}),l.jsx(a,{status:`warning`,children:l.jsx(d,{})}),l.jsx(a,{status:`canceled`,children:l.jsx(d,{})})]}),m={render:e=>l.jsx(`div`,{style:{maxWidth:`50rem`,marginLeft:`auto`,marginRight:`auto`,padding:`1.875rem`},children:l.jsx(a,{...e,id:`disabled-panel`,title:`disabled panel`,action:{icon:`plus`,tooltip:`action tooltip`,callback:()=>window.alert(`action callback`)},disabled:!0,children:l.jsx(d,{})})})},h=()=>l.jsx(`div`,{style:{maxWidth:`50rem`,marginLeft:`auto`,marginRight:`auto`,padding:`1.875rem`},children:l.jsx(a,{title:`small panel`,size:`S`,children:l.jsx(d,{})})}),g=()=>l.jsx(`div`,{style:{maxWidth:`50rem`,marginLeft:`auto`,marginRight:`auto`,padding:`1.875rem`},children:l.jsxs(s,{gap:`S`,align:`stretch`,children:[l.jsx(a,{title:`Simple panel with several metadata`,metadata:[`Duration : 3sec`,l.jsx(r,{children:`Success`},`successTag`)],children:l.jsx(d,{})}),l.jsx(a,{title:`Simple panel with several metadata and action`,metadata:[`Duration : 3sec`,l.jsx(r,{children:`Success`},`successTag`)],action:{icon:`plus`,tooltip:`action tooltip`,callback:()=>window.alert(`action callback`)},children:l.jsx(d,{})}),l.jsx(a,{title:`simple panel with one metadata`,metadata:[`Duration : 3sec`],children:l.jsx(d,{})})]})}),_={render:e=>l.jsx(`div`,{style:{maxWidth:`50rem`,marginLeft:`auto`,marginRight:`auto`,padding:`1.875rem`},children:l.jsx(a,{...e,id:`panel-with-actions`,title:`panel with actions`,action:[{icon:`talend-cog`,tooltip:`action tooltip`,callback:()=>window.alert(`action callback`)},{icon:`plus`,tooltip:`action tooltip`,callback:()=>window.alert(`action callback`)}],children:l.jsx(d,{})})})},v={render:e=>l.jsx(`div`,{style:{maxWidth:`50rem`,marginLeft:`auto`,marginRight:`auto`,padding:`1.875rem`},children:l.jsxs(i,{...e,children:[l.jsx(a,{id:`panel-a`,title:`first panel`,children:l.jsx(d,{})}),l.jsx(a,{id:`panel-b`,title:`second panel`,children:l.jsx(d,{})}),l.jsx(a,{id:`panel-c`,title:`third panel`,children:l.jsx(d,{})})]})})},y=()=>l.jsx(`div`,{style:{maxWidth:`50rem`,marginLeft:`auto`,marginRight:`auto`,padding:`1.875rem`},children:l.jsxs(s,{gap:`S`,align:`stretch`,children:[l.jsx(a,{title:`first panel`,children:l.jsx(d,{})}),l.jsx(a,{title:`second panel`,children:l.jsx(d,{})}),l.jsx(a,{title:`third panel`,children:l.jsx(d,{})})]})}),b=[`SimpleCollapsiblePanel`,`StatusCollapsiblePanel`,`DisabledPanel`,`SmallPanel`,`WithMetadata`,`WithActions`,`AccordionWrapper`,`GroupOfSimplePanels`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`(props: CollapsiblePanelProps) => (
	<div style={{ maxWidth: '50rem', marginLeft: 'auto', marginRight: 'auto', padding: '1.875rem' }}>
		<CollapsiblePanel {...props}>
			<SampleParagraph />
		</CollapsiblePanel>
	</div>
)`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => (
	<div style={{ maxWidth: '50rem', marginLeft: 'auto', marginRight: 'auto', padding: '1.875rem' }}>
		<CollapsiblePanel status="successful">
			<SampleParagraph />
		</CollapsiblePanel>
		<CollapsiblePanel status="failed">
			<SampleParagraph />
		</CollapsiblePanel>
		<CollapsiblePanel status="inProgress">
			<SampleParagraph />
		</CollapsiblePanel>
		<CollapsiblePanel status="warning">
			<SampleParagraph />
		</CollapsiblePanel>
		<CollapsiblePanel status="canceled">
			<SampleParagraph />
		</CollapsiblePanel>
	</div>
)`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<div
			style={{ maxWidth: '50rem', marginLeft: 'auto', marginRight: 'auto', padding: '1.875rem' }}
		>
			<CollapsiblePanel
				{...props}
				id="disabled-panel"
				title="disabled panel"
				action={{
					icon: 'plus',
					tooltip: 'action tooltip',
					callback: () => window.alert('action callback'),
				}}
				disabled
			>
				<SampleParagraph />
			</CollapsiblePanel>
		</div>
	),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => (
	<div style={{ maxWidth: '50rem', marginLeft: 'auto', marginRight: 'auto', padding: '1.875rem' }}>
		<CollapsiblePanel title="small panel" size="S">
			<SampleParagraph />
		</CollapsiblePanel>
	</div>
)`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => (
	<div style={{ maxWidth: '50rem', marginLeft: 'auto', marginRight: 'auto', padding: '1.875rem' }}>
		<StackVertical gap={'S'} align="stretch">
			<CollapsiblePanel
				title="Simple panel with several metadata"
				metadata={['Duration : 3sec', <TagSuccess key="successTag">Success</TagSuccess>]}
			>
				<SampleParagraph />
			</CollapsiblePanel>
			<CollapsiblePanel
				title="Simple panel with several metadata and action"
				metadata={['Duration : 3sec', <TagSuccess key="successTag">Success</TagSuccess>]}
				action={{
					icon: 'plus',
					tooltip: 'action tooltip',
					callback: () => window.alert('action callback'),
				}}
			>
				<SampleParagraph />
			</CollapsiblePanel>
			<CollapsiblePanel title="simple panel with one metadata" metadata={['Duration : 3sec']}>
				<SampleParagraph />
			</CollapsiblePanel>
		</StackVertical>
	</div>
)`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<div
			style={{ maxWidth: '50rem', marginLeft: 'auto', marginRight: 'auto', padding: '1.875rem' }}
		>
			<CollapsiblePanel
				{...props}
				id="panel-with-actions"
				title="panel with actions"
				action={[
					{
						icon: 'talend-cog',
						tooltip: 'action tooltip',
						callback: () => window.alert('action callback'),
					},
					{
						icon: 'plus',
						tooltip: 'action tooltip',
						callback: () => window.alert('action callback'),
					},
				]}
			>
				<SampleParagraph />
			</CollapsiblePanel>
		</div>
	),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<div
			style={{ maxWidth: '50rem', marginLeft: 'auto', marginRight: 'auto', padding: '1.875rem' }}
		>
			<Accordion {...props}>
				<CollapsiblePanel id="panel-a" title="first panel">
					<SampleParagraph />
				</CollapsiblePanel>
				<CollapsiblePanel id="panel-b" title="second panel">
					<SampleParagraph />
				</CollapsiblePanel>
				<CollapsiblePanel id="panel-c" title="third panel">
					<SampleParagraph />
				</CollapsiblePanel>
			</Accordion>
		</div>
	),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => (
	<div style={{ maxWidth: '50rem', marginLeft: 'auto', marginRight: 'auto', padding: '1.875rem' }}>
		<StackVertical gap={'S'} align="stretch">
			<CollapsiblePanel title="first panel">
				<SampleParagraph />
			</CollapsiblePanel>
			<CollapsiblePanel title="second panel">
				<SampleParagraph />
			</CollapsiblePanel>
			<CollapsiblePanel title="third panel">
				<SampleParagraph />
			</CollapsiblePanel>
		</StackVertical>
	</div>
)`,...y.parameters?.docs?.source}}}})))()}export{f as a,_ as c,y as i,g as l,c as n,h as o,m as r,p as s,v as t,x as u};