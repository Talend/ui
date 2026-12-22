import{n as e,r as t}from"./rolldown-runtime-CRPlNszT.js";import{h as n}from"./iframe-D5Diij7_.js";import{t as r}from"./jsx-runtime-L4tNkU3j.js";import{c as i,t as a}from"./src-C34gmjWH.js";var o=t({Default:()=>u,Uncontrolled:()=>d,__namedExportsOrder:()=>f,default:()=>l}),s,c,l,u,d,f;function p(){return(p=e((()=>{s=n(),a(),c=r(),l={title:`Form/Switch`,component:i},u=e=>c.jsx(i,{...e}),u.args={values:[`input`,`both`,`output`]},d=()=>{let e=`value f`,[t,n]=s.useState(e);return c.jsxs(c.Fragment,{children:[c.jsxs(`p`,{children:[`Selected value: `,t]}),c.jsx(i,{values:[`value a`,`value b`,`value c`,`value d`,`value e`,`value f`],defaultValue:e,onChange:(e,t)=>n(t)})]})},f=[`Default`,`Uncontrolled`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(props: any) => <Switch {...props} />`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => {
	const defaultValue = 'value f';
	const [value, setValue] = useState(defaultValue);
	return (
		<>
			<p>Selected value: {value}</p>
			<Switch
				values={['value a', 'value b', 'value c', 'value d', 'value e', 'value f']}
				defaultValue={defaultValue}
				onChange={(_: MouseEvent<HTMLButtonElement>, v: string) => setValue(v)}
			/>
		</>
	);
}`,...d.parameters?.docs?.source}}}})))()}export{p as i,o as n,d as r,u as t};