import{j as t}from"./index-DvCtA7I8.js";import{r as u}from"./iframe-P__SIxdb.js";import{F as e,B as h,I as S,S as b}from"./Dialog-Dh-ijj4V.js";import"./index-BEN4q5of.js";import"./useCopyToClipboard-ByuITsm8.js";import"./TalendDesignTokens-JgHEBmOa.js";import{u as m}from"./index.esm-D_FAtBSo.js";const w={title:"Form/Fields/ToggleSwitch",component:e.ToggleSwitch},n=()=>t.jsxs(b,{gap:"M",justify:"stretch",align:"stretch",children:[t.jsx(e.ToggleSwitch,{placeholder:"Placeholder",name:"time",label:"ToggleSwitch"}),t.jsx(e.ToggleSwitch,{placeholder:"Placeholder",name:"time",label:"ToggleSwitch disabled",disabled:!0}),t.jsx(e.ToggleSwitch,{placeholder:"Placeholder",name:"time",label:"ToggleSwitch read-only",readOnly:!0}),t.jsx(e.ToggleSwitch,{name:"time",label:"ToggleSwitch checked",defaultChecked:!0}),t.jsx(e.ToggleSwitch,{name:"time",label:"ToggleSwitch checked disabled",defaultChecked:!0,disabled:!0}),t.jsx(e.ToggleSwitch,{name:"time",label:"ToggleSwitch checked read-only",defaultChecked:!0,readOnly:!0})]}),i=()=>t.jsxs(t.Fragment,{children:[t.jsx(e.ToggleSwitch,{placeholder:"Placeholder",name:"time",label:"ToggleSwitch inline",isInline:!0}),t.jsx("span",{children:" "}),t.jsx(e.ToggleSwitch,{placeholder:"Placeholder",name:"time",label:"ToggleSwitch inline",isInline:!0,defaultChecked:!0})]}),a=()=>t.jsx("div",{style:{width:"200px"},children:t.jsx(e.ToggleSwitch,{placeholder:"Placeholder",name:"time",label:"Label with a lot of content, too much probably, and most certainly enough to generate a line break in this small box."})}),r=()=>{const{register:o,watch:s}=m(),d=s("option-a");return t.jsxs(e,{children:[t.jsxs(e.Fieldset,{legend:"Control switch state",required:!0,children:[t.jsx(e.ToggleSwitch,{label:"Toggle all",...o("option-a")}),t.jsx(e.ToggleSwitch,{label:"Controlled switch",checked:d,...o("option-b")})]}),t.jsx(e.Buttons,{children:t.jsx(h,{onClick:()=>{},type:"submit",children:"Submit"})})]})},c=()=>{const{register:o,handleSubmit:s,watch:d}=m(),[g,p]=u.useState(),l=d();return t.jsxs(e,{onSubmit:s(p),children:[g&&t.jsx(S,{title:"Form data",description:JSON.stringify(g,null,2),withBackground:!0}),t.jsxs(e.Fieldset,{legend:"Enabled",children:[t.jsx(e.ToggleSwitch,{label:"Option a",...o("option-a"),checked:l["option-a"]}),t.jsx(e.ToggleSwitch,{label:"Option b",defaultChecked:!0,...o("option-b"),checked:l["option-b"]})]}),t.jsxs(e.Fieldset,{legend:"Read only",readOnly:!0,children:[t.jsx(e.ToggleSwitch,{label:"Option c",...o("option-c"),checked:l["option-c"]}),t.jsx(e.ToggleSwitch,{label:"Option d",defaultChecked:!0,...o("option-d"),checked:l["option-d"]})]}),t.jsxs(e.Fieldset,{legend:"Disabled",disabled:!0,children:[t.jsx(e.ToggleSwitch,{label:"Option e",disabled:!0,...o("option-e"),checked:l["option-e"]}),t.jsx(e.ToggleSwitch,{label:"Option f",defaultChecked:!0,disabled:!0,...o("option-f"),checked:l["option-f"]})]}),t.jsx(e.Buttons,{children:t.jsx(h,{onClick:()=>{},type:"submit",children:"Submit"})})]})},F=["ToggleSwitchStates","ToggleSwitchInline","ToggleSwitchWithLongLabel","ToggleSwitchControlled","ToggleSwitchReactHooksForm"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.ToggleSwitch placeholder="Placeholder" name="time" label="ToggleSwitch" />
		<Form.ToggleSwitch
			placeholder="Placeholder"
			name="time"
			label="ToggleSwitch disabled"
			disabled
		/>
		<Form.ToggleSwitch
			placeholder="Placeholder"
			name="time"
			label="ToggleSwitch read-only"
			readOnly
		/>
		<Form.ToggleSwitch name="time" label="ToggleSwitch checked" defaultChecked />
		<Form.ToggleSwitch name="time" label="ToggleSwitch checked disabled" defaultChecked disabled />
		<Form.ToggleSwitch name="time" label="ToggleSwitch checked read-only" defaultChecked readOnly />
	</StackVertical>
)`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`() => (
	<>
		<Form.ToggleSwitch placeholder="Placeholder" name="time" label="ToggleSwitch inline" isInline />
		<span> </span>
		<Form.ToggleSwitch
			placeholder="Placeholder"
			name="time"
			label="ToggleSwitch inline"
			isInline
			defaultChecked
		/>
	</>
)`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => (
	<div style={{ width: '200px' }}>
		<Form.ToggleSwitch
			placeholder="Placeholder"
			name="time"
			label="Label with a lot of content, too much probably, and most certainly enough to generate a line break in this small box."
		/>
	</div>
)`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => {
	const { register, watch } = useForm();
	const optionA = watch('option-a');
	return (
		<Form>
			<Form.Fieldset legend="Control switch state" required>
				<Form.ToggleSwitch label="Toggle all" {...register('option-a')} />
				<Form.ToggleSwitch label="Controlled switch" checked={optionA} {...register('option-b')} />
			</Form.Fieldset>
			<Form.Buttons>
				<ButtonPrimary onClick={() => {}} type="submit">
					Submit
				</ButtonPrimary>
			</Form.Buttons>
		</Form>
	);
}`,...r.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
	const { register, handleSubmit, watch } = useForm<Inputs>();
	const [formData, setFormData] = useState<null | Inputs>();
	const watchAllFields = watch();

	return (
		<Form onSubmit={handleSubmit(setFormData)}>
			{formData && (
				<InlineMessageInformation
					title={'Form data'}
					description={JSON.stringify(formData, null, 2)}
					withBackground
				/>
			)}
			<Form.Fieldset legend="Enabled">
				<Form.ToggleSwitch
					label="Option a"
					{...register('option-a')}
					checked={watchAllFields['option-a']}
				/>
				<Form.ToggleSwitch
					label="Option b"
					defaultChecked
					{...register('option-b')}
					checked={watchAllFields['option-b']}
				/>
			</Form.Fieldset>
			<Form.Fieldset legend="Read only" readOnly>
				<Form.ToggleSwitch
					label="Option c"
					{...register('option-c')}
					checked={watchAllFields['option-c']}
				/>
				<Form.ToggleSwitch
					label="Option d"
					defaultChecked
					{...register('option-d')}
					checked={watchAllFields['option-d']}
				/>
			</Form.Fieldset>
			<Form.Fieldset legend="Disabled" disabled>
				<Form.ToggleSwitch
					label="Option e"
					disabled
					{...register('option-e')}
					checked={watchAllFields['option-e']}
				/>
				<Form.ToggleSwitch
					label="Option f"
					defaultChecked
					disabled
					{...register('option-f')}
					checked={watchAllFields['option-f']}
				/>
			</Form.Fieldset>
			<Form.Buttons>
				<ButtonPrimary onClick={() => {}} type="submit">
					Submit
				</ButtonPrimary>
			</Form.Buttons>
		</Form>
	);
}`,...c.parameters?.docs?.source}}};const O=Object.freeze(Object.defineProperty({__proto__:null,ToggleSwitchControlled:r,ToggleSwitchInline:i,ToggleSwitchReactHooksForm:c,ToggleSwitchStates:n,ToggleSwitchWithLongLabel:a,__namedExportsOrder:F,default:w},Symbol.toStringTag,{value:"Module"}));export{O as S,n as T,i as a,a as b,r as c,c as d};
