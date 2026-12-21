import{j as t}from"./index-DtpqkA6i.js";import{r as u}from"./iframe-BKbu-a3j.js";import{B as o,n as m,o as S,p as B,q as g}from"./DialogBackdrop-ZRFkTL_5.js";import{a as p,S as e,V as v}from"./Skeleton-DZaLf0Tv.js";import"./useCopyToClipboard-CpF5MEHv.js";import"./index-CXxfuOr6.js";import"./TalendDesignTokens-JgHEBmOa.js";const j={component:o,title:"Messaging/Badge"},n=a=>t.jsx(o,{...a});n.args={label:"Badge",value:["Feature"],semantic:"none"};n.argTypes={label:{control:{type:"text"}},value:{control:{type:"text"}},variant:{control:{type:"select"},options:["badge","tag","dropdown","popover"]}};const i=[{id:"1",label:"Feature"},{id:"2",label:"Item"},{id:"3",label:"Component"}],r=()=>t.jsxs(p,{gap:"S",justify:"spaceBetween",children:[t.jsxs(e,{align:"center",gap:"S",justify:"spaceBetween",children:['Component Badge w/ variant "badge"',t.jsx(o,{label:"Wonderful",value:["Feature"],variant:"badge"})]}),t.jsxs(e,{align:"center",gap:"S",justify:"spaceBetween",children:["Variant component BadgeValue",t.jsx(g,{label:"Wonderful",value:["Feature"]})]}),t.jsxs(e,{align:"center",gap:"S",justify:"spaceBetween",children:["Variant component BadgeValue w/ multi value",t.jsx(g,{label:"Wonderful",value:["Feature","Item","Component"]})]})]}),s=()=>t.jsxs(p,{gap:"S",justify:"spaceBetween",children:[t.jsxs(e,{align:"center",gap:"S",justify:"spaceBetween",children:['Component Badge w/ variant "tag"',t.jsx(o,{label:"Delightful",variant:"tag"})]}),t.jsxs(e,{align:"center",gap:"S",justify:"spaceBetween",children:["Variant component BadgeTag",t.jsx(B,{label:"Delightful"})]})]}),l=()=>{const[a,d]=u.useState("3");return t.jsxs(p,{gap:"S",justify:"spaceBetween",children:[t.jsxs(e,{align:"center",gap:"S",justify:"spaceBetween",children:['Component Badge w/ variant "dropdown"',t.jsx(o,{label:"Awesome",selectedId:a,value:i,onChange:d,variant:"dropdown"})]}),t.jsxs(e,{align:"center",gap:"S",justify:"spaceBetween",children:["Variant component BadgeDropdown",t.jsx(m,{label:"Awesome",selectedId:a,value:i,onChange:d})]})]})},c=()=>t.jsxs(p,{gap:"S",justify:"spaceBetween",children:[t.jsxs(e,{align:"center",gap:"S",justify:"spaceBetween",children:['Component Badge w/ variant "popover"',t.jsx(o,{label:"Marvellous",value:i,variant:"popover",children:t.jsx("div",{children:"Some content with very loooooooooooooooooooooong text"})})]}),t.jsxs(e,{align:"center",gap:"S",justify:"spaceBetween",children:["Variant component BadgePopover",t.jsx(S,{label:"Marvellous",value:i,children:i.map(a=>t.jsx(v,{label:a.label,name:a.id},`checkbox-${a.id}`))})]})]}),w=["Overview","StoryBadgeValue","StoryBadgeTag","StoryBadgeDropdown","StoryBadgePopover"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"(props: BadgeProps) => <Badge {...props} />",...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => (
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
)`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => (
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
)`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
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
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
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
}`,...c.parameters?.docs?.source}}};const z=Object.freeze(Object.defineProperty({__proto__:null,Overview:n,StoryBadgeDropdown:l,StoryBadgePopover:c,StoryBadgeTag:s,StoryBadgeValue:r,__namedExportsOrder:w,default:j},Symbol.toStringTag,{value:"Module"}));export{z as S,r as a,s as b,l as c,c as d};
