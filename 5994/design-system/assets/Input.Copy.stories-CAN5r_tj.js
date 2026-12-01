import{j as t}from"./index-DvCtA7I8.js";import{r as d}from"./iframe-P__SIxdb.js";import"./DialogBackdrop-CvRy8J7i.js";import{F as e,a as p,z as g,e as h,B as F}from"./Skeleton-CclxYZMl.js";import"./useCopyToClipboard-ByuITsm8.js";import"./index-BEN4q5of.js";import"./TalendDesignTokens-JgHEBmOa.js";import{u as S}from"./index.esm-D_FAtBSo.js";const x={title:"Form/Fields/Copy",component:e.Copy},a=()=>t.jsxs(p,{gap:"M",justify:"stretch",align:"stretch",children:[t.jsx(e.Copy,{name:"copy",label:"Copy field"}),t.jsx(e.Copy,{name:"copy",label:"Copy field disabled",disabled:!0}),t.jsx(e.Copy,{name:"copy",label:"Copy field read-only",readOnly:!0})]}),n=()=>t.jsxs(p,{gap:"M",justify:"stretch",align:"stretch",children:[t.jsx(e.Copy,{defaultValue:"04e16f12-2b39-44c6-ab67-20da4e7d9cd5",name:"copy",label:"Copy field"}),t.jsx(e.Copy,{defaultValue:"04e16f12-2b39-44c6-ab67-20da4e7d9cd5",name:"copy",label:"Copy field disabled",disabled:!0}),t.jsx(e.Copy,{defaultValue:"04e16f12-2b39-44c6-ab67-20da4e7d9cd5",name:"copy",label:"Copy field read-only",readOnly:!0})]}),o=()=>t.jsx(e.Copy,{defaultValue:"04e16f12-2b39-44c6-ab67-20da4e7d9cd5",name:"copy",label:"Copy field",prefix:"uuid"}),r=()=>{const u=()=>`${[1e7]}-1000-4000-8000-${1e11}`.replace(/[018]/g,C=>{const c=parseInt(C);return(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16)}),{register:m,handleSubmit:y,setValue:f,watch:b}=S(),[l,s]=d.useState(),i=b("apiKey");return d.useEffect(()=>{s(null)},[i,s]),t.jsxs(e,{onSubmit:y(s),children:[l&&t.jsx(g,{title:"Form data",description:JSON.stringify(l,null,2),withBackground:!0}),t.jsxs(e.Row,{children:[t.jsx(e.Copy,{hideLabel:!0,label:"Key",defaultValue:"10ca0868-1010-4b4a-a2cc-ff737527a7b5",description:"This information is displayed only once.",name:"apiKey",value:i,ref:m()}),t.jsx(h,{icon:"talend-refresh",onClick:()=>f("apiKey",u()),children:"Regenerate"})]}),t.jsx(e.Buttons,{children:t.jsx(F,{type:"submit",onClick:()=>{},children:"Submit"})})]})},j=["CopyStates","CopyStatesWithContents","CopyWithPrefix","ReactHookForm"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Copy name="copy" label="Copy field" />
		<Form.Copy name="copy" label="Copy field disabled" disabled />
		<Form.Copy name="copy" label="Copy field read-only" readOnly />
	</StackVertical>
)`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => (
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
)`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => (
	<Form.Copy
		defaultValue="04e16f12-2b39-44c6-ab67-20da4e7d9cd5"
		name="copy"
		label="Copy field"
		prefix="uuid"
	/>
)`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => {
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
}`,...r.parameters?.docs?.source}}};const O=Object.freeze(Object.defineProperty({__proto__:null,CopyStates:a,CopyStatesWithContents:n,CopyWithPrefix:o,ReactHookForm:r,__namedExportsOrder:j,default:x},Symbol.toStringTag,{value:"Module"}));export{a as C,r as R,O as S,n as a,o as b};
