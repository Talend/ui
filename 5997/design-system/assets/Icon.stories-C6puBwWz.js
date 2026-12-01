import{j as e}from"./index-DtpqkA6i.js";import"./DialogBackdrop-ZRFkTL_5.js";import{I as E,F as o,S as x,H as d}from"./Skeleton-DZaLf0Tv.js";import{r as n}from"./iframe-BKbu-a3j.js";import"./useCopyToClipboard-CpF5MEHv.js";import"./index-CXxfuOr6.js";import"./TalendDesignTokens-JgHEBmOa.js";import{I as H,d as M}from"./blocks-C80Bny0D.js";const C=({children:r,docs:a})=>{const[c,i]=n.useState([]),[m,h]=n.useState(""),[j,I]=n.useState(2),[p,b]=n.useState(),[T,y]=n.useState(""),[u,v]=n.useState(),[S,z]=n.useState(),[g,w]=n.useState();n.useEffect(()=>{E.getAllIconIds().then(t=>{const F=t.filter(f=>f&&!f.includes(":"));i(F)})},[]);const A=t=>{h(t.currentTarget.value)},U=t=>{I(parseFloat(t.currentTarget.value))},_=t=>{y(t.currentTarget.value)},k=t=>a?e.jsx(M,{children:t.children}):e.jsx("div",{children:t.children});return e.jsxs(e.Fragment,{children:[e.jsxs(o,{children:[e.jsxs(x,{gap:"M",children:[e.jsx(o.Search,{name:"search",label:"Search",onChange:A}),e.jsxs(o.Select,{name:"Size",label:"Size",onChange:U,value:j,children:[e.jsx("option",{value:"1",children:"S"}),e.jsx("option",{value:"2",children:"M"}),e.jsx("option",{value:"3",children:"L"}),e.jsx("option",{value:"4",children:"XL"})]}),e.jsxs(o.Select,{name:"Transform",label:"Transform",onChange:_,children:[e.jsx("option",{children:"spin"}),e.jsx("option",{children:"rotate-45"}),e.jsx("option",{children:"rotate-90"}),e.jsx("option",{children:"rotate-135"}),e.jsx("option",{children:"rotate-180"}),e.jsx("option",{children:"rotate-225"}),e.jsx("option",{children:"rotate-270"}),e.jsx("option",{children:"rotate-315"}),e.jsx("option",{children:"flip-horizontal"}),e.jsx("option",{children:"flip-vertical"})]})]}),e.jsxs(x,{gap:"M",children:[e.jsx(o.ToggleSwitch,{label:"Use color",name:"color",onChange:()=>v(!u),checked:!!u}),e.jsx(o.ToggleSwitch,{label:"Use border",name:"border",onChange:()=>w(!g),checked:!!g}),e.jsx(o.ToggleSwitch,{name:"grayscale",label:"Use grayscale filter",onChange:()=>b(!p),checked:!!p})]}),u?e.jsx(o.Color,{label:"Color",onChange:t=>z(t.currentTarget.value),value:S,name:"color"}):null]}),e.jsx("div",{style:{marginTop:"1.875rem",color:S},children:e.jsx(k,{children:c.filter(t=>t&&t.includes(m)).map(t=>t&&r({name:t,size:j,transform:T,useCurrentColor:u,border:g,filter:p}))})})]})},R=()=>e.jsx(C,{docs:!0,children:({name:r,size:a,transform:c,border:i,filter:m,useCurrentColor:h})=>e.jsx(H,{name:r,children:e.jsx(d,{name:r,style:{width:`${a}rem`,height:`${a}rem`,filter:m?"url('#talend-grayscale')":"none"},transform:c,border:i})},r)}),O={title:"Icons/Icon"},s=r=>e.jsxs(x,{gap:"XS",children:[e.jsx(d,{name:r.name,style:{width:"0.75rem",height:"0.75rem"}}),e.jsx(d,{name:r.name}),e.jsx(d,{name:r.name,style:{width:"1.5rem",height:"1.5rem"}})]});s.args={name:"talend-cross"};s.argTypes={name:{control:"string"}};const l=()=>e.jsx(C,{children:({name:r,size:a,transform:c,border:i,filter:m,useCurrentColor:h})=>e.jsx(d,{name:r,size:a,transform:c,border:i,filter:m,useCurrentColor:h})});l.parameters={chromatic:{disableSnapshot:!0}};const P=["Usage","AllIcons"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`(args: UsageProps) => (
	<StackHorizontal gap="XS">
		<Icon name={args.name} style={{ width: '0.75rem', height: '0.75rem' }} />
		<Icon name={args.name} />
		<Icon name={args.name} style={{ width: '1.5rem', height: '1.5rem' }} />
	</StackHorizontal>
)`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => (
	<AllIconsTemplate>
		{({ name, size, transform, border, filter, useCurrentColor }) => (
			<Icon
				name={name}
				size={size}
				transform={transform}
				border={border}
				filter={filter}
				useCurrentColor={useCurrentColor}
			/>
		)}
	</AllIconsTemplate>
)`,...l.parameters?.docs?.source}}};const W=Object.freeze(Object.defineProperty({__proto__:null,AllIcons:l,Usage:s,__namedExportsOrder:P,default:O},Symbol.toStringTag,{value:"Module"}));export{R as A,W as S,s as U};
