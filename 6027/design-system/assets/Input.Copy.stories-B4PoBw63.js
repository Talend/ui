import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-D04KOQS_.js";import{t as r}from"./jsx-runtime-DmxQi1QM.js";import{C as i,Tt as a,Ut as o,V as s,xt as c}from"./Enumeration-CmKxqVSy.js";import{t as l}from"./src-DAprgrZT.js";import{n as u,t as d}from"./index.esm-ByghpAdW.js";var f=t({CopyStates:()=>g,CopyStatesWithContents:()=>_,CopyWithPrefix:()=>v,ReactHookForm:()=>y,__namedExportsOrder:()=>b,default:()=>h}),p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{p=n(),l(),d(),m=r(),h={title:`Form/Fields/Copy`,component:i.Copy},g=()=>m.jsxs(o,{gap:`M`,justify:`stretch`,align:`stretch`,children:[m.jsx(i.Copy,{name:`copy`,label:`Copy field`}),m.jsx(i.Copy,{name:`copy`,label:`Copy field disabled`,disabled:!0}),m.jsx(i.Copy,{name:`copy`,label:`Copy field read-only`,readOnly:!0})]}),_=()=>m.jsxs(o,{gap:`M`,justify:`stretch`,align:`stretch`,children:[m.jsx(i.Copy,{defaultValue:`04e16f12-2b39-44c6-ab67-20da4e7d9cd5`,name:`copy`,label:`Copy field`}),m.jsx(i.Copy,{defaultValue:`04e16f12-2b39-44c6-ab67-20da4e7d9cd5`,name:`copy`,label:`Copy field disabled`,disabled:!0}),m.jsx(i.Copy,{defaultValue:`04e16f12-2b39-44c6-ab67-20da4e7d9cd5`,name:`copy`,label:`Copy field read-only`,readOnly:!0})]}),v=()=>m.jsx(i.Copy,{defaultValue:`04e16f12-2b39-44c6-ab67-20da4e7d9cd5`,name:`copy`,label:`Copy field`,prefix:`uuid`}),y=()=>{let e=()=>`10000000-1000-4000-8000-100000000000`.replace(/[018]/g,e=>{let t=parseInt(e);return(t^crypto.getRandomValues(new Uint8Array(1))[0]&15>>t/4).toString(16)}),{register:t,handleSubmit:n,setValue:r,watch:o}=u(),[l,d]=p.useState(),f=o(`apiKey`);return p.useEffect(()=>{d(null)},[f,d]),m.jsxs(i,{onSubmit:n(d),children:[l&&m.jsx(s,{title:`Form data`,description:JSON.stringify(l,null,2),withBackground:!0}),m.jsxs(i.Row,{children:[m.jsx(i.Copy,{hideLabel:!0,label:`Key`,defaultValue:`10ca0868-1010-4b4a-a2cc-ff737527a7b5`,description:`This information is displayed only once.`,name:`apiKey`,value:f,ref:t()}),m.jsx(c,{icon:`talend-refresh`,onClick:()=>r(`apiKey`,e()),children:`Regenerate`})]}),m.jsx(i.Buttons,{children:m.jsx(a,{type:`submit`,onClick:()=>{},children:`Submit`})})]})},b=[`CopyStates`,`CopyStatesWithContents`,`CopyWithPrefix`,`ReactHookForm`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Copy name="copy" label="Copy field" />
		<Form.Copy name="copy" label="Copy field disabled" disabled />
		<Form.Copy name="copy" label="Copy field read-only" readOnly />
	</StackVertical>
)`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Copy defaultValue="04e16f12-2b39-44c6-ab67-20da4e7d9cd5" name="copy" label="Copy field" />
		<Form.Copy
			defaultValue="04e16f12-2b39-44c6-ab67-20da4e7d9cd5"
			name="copy"
			label="Copy field disabled"
			disabled
		/>
		<Form.Copy
			defaultValue="04e16f12-2b39-44c6-ab67-20da4e7d9cd5"
			name="copy"
			label="Copy field read-only"
			readOnly
		/>
	</StackVertical>
)`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => (
	<Form.Copy
		defaultValue="04e16f12-2b39-44c6-ab67-20da4e7d9cd5"
		name="copy"
		label="Copy field"
		prefix="uuid"
	/>
)`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
	const getUUID = () =>
		\`\${[1e7]}-\${1e3}-\${4e3}-\${8e3}-\${1e11}\`.replace(/[018]/g, c => {
			const convertedC = parseInt(c);
			return (
				convertedC ^
				(crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (convertedC / 4)))
			).toString(16);
		});
	const { register, handleSubmit, setValue, watch } = useForm<CopyFormData>();
	const [formData, setFormData] = useState<null | CopyFormData>();
	const inputValue = watch('apiKey');

	useEffect(() => {
		setFormData(null);
	}, [inputValue, setFormData]);

	return (
		<Form onSubmit={handleSubmit(setFormData)}>
			{formData && (
				<InlineMessageInformation
					title={'Form data'}
					description={JSON.stringify(formData, null, 2)}
					withBackground
				/>
			)}
			<Form.Row>
				<Form.Copy
					hideLabel
					label={'Key'}
					defaultValue="10ca0868-1010-4b4a-a2cc-ff737527a7b5"
					description={'This information is displayed only once.'}
					name="apiKey"
					value={inputValue}
					ref={register()}
				/>
				<ButtonTertiary icon="talend-refresh" onClick={() => setValue('apiKey', getUUID())}>
					Regenerate
				</ButtonTertiary>
			</Form.Row>
			<Form.Buttons>
				<ButtonPrimary type="submit" onClick={() => {}}>
					Submit
				</ButtonPrimary>
			</Form.Buttons>
		</Form>
	);
}`,...y.parameters?.docs?.source}}}})))()}export{y as a,f as i,_ as n,x as o,v as r,g as t};