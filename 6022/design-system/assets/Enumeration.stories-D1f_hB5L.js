import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-CjhWUvma.js";import{t as r}from"./jsx-runtime-x_iW0LEf.js";import{n as i,t as a}from"./Enumeration-CzM-LMHW.js";var o=t({Default:()=>d,Empty:()=>f,__namedExportsOrder:()=>p,default:()=>l}),s,c,l,u,d,f,p;function m(){return(m=e((()=>{s=n(),a(),c=r(),l={component:i,title:`Form/Enumeration`},u=(e,t)=>{let n=[];for(let r=0;r<t;r++)r<=e?n.push(`Item ${r+1}`):n.push(``);return n},d=()=>{let[e,t]=s.useState([...u(100,500)]);return c.jsx(i,{id:`default`,items:e,loadMoreRows:({stopIndex:e})=>new Promise(n=>{t([...u(e,500)]),n()}),onChange:t,onImport:n=>{t([...n,...e])},title:`This is a title`})},d.parameters={chromatic:{disableSnapshot:!0}},f=()=>{let[e,t]=s.useState([]);return c.jsx(i,{title:`This is a title`,items:e,id:`empty`,onChange:t})},p=[`Default`,`Empty`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
	const [items, setItems] = useState([...getItems(100, 500)]);

	return (
		<Enumeration
			id={'default'}
			items={items}
			loadMoreRows={({ stopIndex }) =>
				new Promise<void>(resolve => {
					setItems([...getItems(stopIndex, 500)]);
					resolve();
				})
			}
			onChange={setItems}
			onImport={(data: string[]) => {
				setItems([...data, ...items]);
			}}
			title="This is a title"
		/>
	);
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => {
	const [items, setItems] = useState<string[]>([]);

	return <Enumeration title="This is a title" items={items} id={'empty'} onChange={setItems} />;
}`,...f.parameters?.docs?.source}}}})))()}export{m as i,f as n,o as r,d as t};