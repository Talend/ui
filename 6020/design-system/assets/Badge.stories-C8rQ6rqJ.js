import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-CjhWUvma.js";import{t as r}from"./jsx-runtime-x_iW0LEf.js";import{Et as i,St as a,bt as o,gt as s,t as c,vt as l}from"./src-D2BpvhtI.js";import{E as u,Gt as d,T as f,Ut as p}from"./Enumeration-CzM-LMHW.js";var m=t({Overview:()=>v,StoryBadgeDropdown:()=>S,StoryBadgePopover:()=>C,StoryBadgeTag:()=>x,StoryBadgeValue:()=>b,__namedExportsOrder:()=>w,default:()=>_}),h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{h=n(),c(),u(),g=r(),_={component:s,title:`Messaging/Badge`},v=e=>g.jsx(s,{...e}),v.args={label:`Badge`,value:[`Feature`],semantic:`none`},v.argTypes={label:{control:{type:`text`}},value:{control:{type:`text`}},variant:{control:{type:`select`},options:[`badge`,`tag`,`dropdown`,`popover`]}},y=[{id:`1`,label:`Feature`},{id:`2`,label:`Item`},{id:`3`,label:`Component`}],b=()=>g.jsxs(p,{gap:`S`,justify:`spaceBetween`,children:[g.jsxs(d,{align:`center`,gap:`S`,justify:`spaceBetween`,children:[`Component Badge w/ variant "badge"`,g.jsx(s,{label:`Wonderful`,value:[`Feature`],variant:`badge`})]}),g.jsxs(d,{align:`center`,gap:`S`,justify:`spaceBetween`,children:[`Variant component BadgeValue`,g.jsx(l,{label:`Wonderful`,value:[`Feature`]})]}),g.jsxs(d,{align:`center`,gap:`S`,justify:`spaceBetween`,children:[`Variant component BadgeValue w/ multi value`,g.jsx(l,{label:`Wonderful`,value:[`Feature`,`Item`,`Component`]})]})]}),x=()=>g.jsxs(p,{gap:`S`,justify:`spaceBetween`,children:[g.jsxs(d,{align:`center`,gap:`S`,justify:`spaceBetween`,children:[`Component Badge w/ variant "tag"`,g.jsx(s,{label:`Delightful`,variant:`tag`})]}),g.jsxs(d,{align:`center`,gap:`S`,justify:`spaceBetween`,children:[`Variant component BadgeTag`,g.jsx(o,{label:`Delightful`})]})]}),S=()=>{let[e,t]=h.useState(`3`);return g.jsxs(p,{gap:`S`,justify:`spaceBetween`,children:[g.jsxs(d,{align:`center`,gap:`S`,justify:`spaceBetween`,children:[`Component Badge w/ variant "dropdown"`,g.jsx(s,{label:`Awesome`,selectedId:e,value:y,onChange:t,variant:`dropdown`})]}),g.jsxs(d,{align:`center`,gap:`S`,justify:`spaceBetween`,children:[`Variant component BadgeDropdown`,g.jsx(i,{label:`Awesome`,selectedId:e,value:y,onChange:t})]})]})},C=()=>g.jsxs(p,{gap:`S`,justify:`spaceBetween`,children:[g.jsxs(d,{align:`center`,gap:`S`,justify:`spaceBetween`,children:[`Component Badge w/ variant "popover"`,g.jsx(s,{label:`Marvellous`,value:y,variant:`popover`,children:g.jsx(`div`,{children:`Some content with very loooooooooooooooooooooong text`})})]}),g.jsxs(d,{align:`center`,gap:`S`,justify:`spaceBetween`,children:[`Variant component BadgePopover`,g.jsx(a,{label:`Marvellous`,value:y,children:y.map(e=>g.jsx(f,{label:e.label,name:e.id},`checkbox-${e.id}`))})]})]}),w=[`Overview`,`StoryBadgeValue`,`StoryBadgeTag`,`StoryBadgeDropdown`,`StoryBadgePopover`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`(props: BadgeProps) => <Badge {...props} />`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="S" justify="spaceBetween">
		<StackHorizontal align="center" gap="S" justify="spaceBetween">
			Component Badge w/ variant "badge"
			<Badge label="Wonderful" value={['Feature']} variant="badge" />
		</StackHorizontal>

		<StackHorizontal align="center" gap="S" justify="spaceBetween">
			Variant component BadgeValue
			<BadgeValue label="Wonderful" value={['Feature']} />
		</StackHorizontal>

		<StackHorizontal align="center" gap="S" justify="spaceBetween">
			Variant component BadgeValue w/ multi value
			<BadgeValue label="Wonderful" value={['Feature', 'Item', 'Component']} />
		</StackHorizontal>
	</StackVertical>
)`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="S" justify="spaceBetween">
		<StackHorizontal align="center" gap="S" justify="spaceBetween">
			Component Badge w/ variant "tag"
			<Badge label="Delightful" variant="tag" />
		</StackHorizontal>

		<StackHorizontal align="center" gap="S" justify="spaceBetween">
			Variant component BadgeTag
			<BadgeTag label="Delightful" />
		</StackHorizontal>
	</StackVertical>
)`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`() => {
	const [selectedValue, setSelectedValue] = useState('3');

	return (
		<StackVertical gap="S" justify="spaceBetween">
			<StackHorizontal align="center" gap="S" justify="spaceBetween">
				Component Badge w/ variant "dropdown"
				<Badge
					label="Awesome"
					selectedId={selectedValue}
					value={items}
					onChange={setSelectedValue}
					variant="dropdown"
				/>
			</StackHorizontal>

			<StackHorizontal align="center" gap="S" justify="spaceBetween">
				Variant component BadgeDropdown
				<BadgeDropdown
					label="Awesome"
					selectedId={selectedValue}
					value={items}
					onChange={setSelectedValue}
				/>
			</StackHorizontal>
		</StackVertical>
	);
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`() => {
	return (
		<StackVertical gap="S" justify="spaceBetween">
			<StackHorizontal align="center" gap="S" justify="spaceBetween">
				Component Badge w/ variant "popover"
				<Badge label="Marvellous" value={items} variant="popover">
					<div>Some content with very loooooooooooooooooooooong text</div>
				</Badge>
			</StackHorizontal>

			<StackHorizontal align="center" gap="S" justify="spaceBetween">
				Variant component BadgePopover
				<BadgePopover label="Marvellous" value={items}>
					{items.map(item => (
						<Checkbox key={\`checkbox-\${item.id}\`} label={item.label} name={item.id} />
					))}
				</BadgePopover>
			</StackHorizontal>
		</StackVertical>
	);
}`,...C.parameters?.docs?.source}}}})))()}export{b as a,x as i,S as n,T as o,C as r,m as t};