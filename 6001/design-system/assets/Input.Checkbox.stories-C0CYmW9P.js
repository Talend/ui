import{j as e}from"./index-DtpqkA6i.js";import{r as x}from"./iframe-BKbu-a3j.js";import"./DialogBackdrop-ZRFkTL_5.js";import{F as t,B as h,a as d,z as p}from"./Skeleton-DZaLf0Tv.js";import"./useCopyToClipboard-CpF5MEHv.js";import"./index-CXxfuOr6.js";import"./TalendDesignTokens-JgHEBmOa.js";import{u as m}from"./index.esm-DCSOM3du.js";const u={title:"Form/Fields/Checkbox",component:t.Checkbox},n=()=>e.jsxs(d,{gap:"M",justify:"stretch",align:"stretch",children:[e.jsx(t.Checkbox,{name:"checkbox",label:"Checkbox"}),e.jsx(t.Checkbox,{name:"checkbox",label:"Indeterminate Checkbox",indeterminate:!0}),e.jsx(t.Checkbox,{name:"checkbox",label:"Checked Checkbox",checked:!0})]}),c=()=>e.jsxs(d,{gap:"M",justify:"stretch",align:"stretch",children:[e.jsx(t.Checkbox,{name:"checkbox",label:"Checkbox",disabled:!0}),e.jsx(t.Checkbox,{name:"checkbox",label:"Indeterminate Checkbox",indeterminate:!0,disabled:!0}),e.jsx(t.Checkbox,{name:"checkbox",label:"Checked Checkbox",checked:!0,disabled:!0})]}),a=()=>e.jsxs(d,{gap:"M",justify:"stretch",align:"stretch",children:[e.jsx(t.Checkbox,{name:"checkbox",label:"Checkbox",readOnly:!0}),e.jsx(t.Checkbox,{name:"checkbox",label:"Indeterminate Checkbox",indeterminate:!0,readOnly:!0}),e.jsx(t.Checkbox,{name:"checkbox",label:"Checked Checkbox",checked:!0,readOnly:!0})]}),i=()=>{const{register:o,handleSubmit:b}=m(),[l,k]=x.useState();return e.jsxs(t,{onSubmit:b(k),children:[l&&e.jsx(p,{title:"Form data",description:JSON.stringify(l,null,2),withBackground:!0}),e.jsxs(t.Fieldset,{legend:"Pick one or multiple options",required:!0,children:[e.jsx(t.Checkbox,{label:"Option A",...o("option-a")}),e.jsx(t.Checkbox,{label:"Option B",checked:!0,...o("option-b")})]}),e.jsx(t.Fieldset,{legend:"Pick one or multiple inline options",required:!0,children:e.jsxs(t.Row,{children:[e.jsx(t.Checkbox,{label:"Inline option A",...o("inline-option-a")}),e.jsx(t.Checkbox,{label:"Inline option B",checked:!0,...o("inline-option-b")})]})}),e.jsxs(t.Fieldset,{legend:"Read only are sent",required:!0,readOnly:!0,children:[e.jsx(t.Checkbox,{label:"Option C",...o("option-c")}),e.jsx(t.Checkbox,{label:"Option D",checked:!0,...o("option-d")})]}),e.jsxs(t.Fieldset,{legend:"Disabled are not sent",required:!0,disabled:!0,children:[e.jsx(t.Checkbox,{label:"Option E",...o("option-e",{disabled:!0})}),e.jsx(t.Checkbox,{label:"Option F",checked:!0,...o("option-f",{disabled:!0})})]}),e.jsx(t.Buttons,{children:e.jsx(h,{type:"submit",onClick:()=>{},children:"Submit"})})]})},s=()=>{const{register:o,watch:b}=m(),l=b("option-a");return e.jsxs(t,{children:[e.jsxs(t.Fieldset,{legend:"Control checkbox state",required:!0,children:[e.jsx(t.Checkbox,{label:"Toggle all",...o("option-a")}),e.jsx(t.Checkbox,{name:"option-b",label:"Controlled checkbox",checked:l})]}),e.jsx(t.Buttons,{children:e.jsx(h,{type:"submit",onClick:()=>{},children:"Submit"})})]})},r=o=>e.jsx(t.Checkbox,{...o});r.args={label:"Checkbox",indeterminate:!1,readOnly:!1,disabled:!1};r.argTypes={label:{description:"Checkbox label",control:{type:"text"}},indeterminate:{description:"Checkbox is indeterminate or  not",control:{type:"boolean"}},checked:{description:"Checkbox is checked or not",control:{type:"boolean"}},readOnly:{description:"Checkbox is read only or not",control:{type:"boolean"}},disabled:{description:"Checkbox is disabled or not",control:{type:"boolean"}}};const C=["CheckboxFillStates","CheckboxFillStatesDisabled","CheckboxFillStatesReadonly","CheckboxReactHooksForm","CheckboxControlled","Basic"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Checkbox name="checkbox" label="Checkbox" />
		<Form.Checkbox name="checkbox" label="Indeterminate Checkbox" indeterminate />
		<Form.Checkbox name="checkbox" label="Checked Checkbox" checked />
	</StackVertical>
)`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Checkbox name="checkbox" label="Checkbox" disabled />
		<Form.Checkbox name="checkbox" label="Indeterminate Checkbox" indeterminate disabled />
		<Form.Checkbox name="checkbox" label="Checked Checkbox" checked disabled />
	</StackVertical>
)`,...c.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Checkbox name="checkbox" label="Checkbox" readOnly />
		<Form.Checkbox name="checkbox" label="Indeterminate Checkbox" indeterminate readOnly />
		<Form.Checkbox name="checkbox" label="Checked Checkbox" checked readOnly />
	</StackVertical>
)`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`() => {
	const { register, handleSubmit } = useForm();
	const [formData, setFormData] = useState<Inputs>();
	return (
		<Form onSubmit={handleSubmit(setFormData)}>
			{formData && (
				<InlineMessageInformation
					title="Form data"
					description={JSON.stringify(formData, null, 2)}
					withBackground
				/>
			)}
			<Form.Fieldset legend="Pick one or multiple options" required>
				<Form.Checkbox label="Option A" {...register('option-a')} />
				<Form.Checkbox label="Option B" checked {...register('option-b')} />
			</Form.Fieldset>
			<Form.Fieldset legend="Pick one or multiple inline options" required>
				<Form.Row>
					<Form.Checkbox label="Inline option A" {...register('inline-option-a')} />
					<Form.Checkbox label="Inline option B" checked {...register('inline-option-b')} />
				</Form.Row>
			</Form.Fieldset>
			<Form.Fieldset legend="Read only are sent" required readOnly>
				<Form.Checkbox label="Option C" {...register('option-c')} />
				<Form.Checkbox label="Option D" checked {...register('option-d')} />
			</Form.Fieldset>
			<Form.Fieldset legend="Disabled are not sent" required disabled>
				{/* @see https://github.com/react-hook-form/react-hook-form/issues/6690 */}
				<Form.Checkbox label="Option E" {...register('option-e', { disabled: true })} />
				<Form.Checkbox label="Option F" checked {...register('option-f', { disabled: true })} />
			</Form.Fieldset>
			<Form.Buttons>
				<ButtonPrimary type="submit" onClick={() => {}}>
					Submit
				</ButtonPrimary>
			</Form.Buttons>
		</Form>
	);
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
	const { register, watch } = useForm();
	const optionA = watch('option-a');
	return (
		<Form>
			<Form.Fieldset legend="Control checkbox state" required>
				<Form.Checkbox label="Toggle all" {...register('option-a')} />
				<Form.Checkbox name="option-b" label="Controlled checkbox" checked={optionA} />
			</Form.Fieldset>
			<Form.Buttons>
				<ButtonPrimary type="submit" onClick={() => {}}>
					Submit
				</ButtonPrimary>
			</Form.Buttons>
		</Form>
	);
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"(args: any) => <Form.Checkbox {...args} />",...r.parameters?.docs?.source}}};const I=Object.freeze(Object.defineProperty({__proto__:null,Basic:r,CheckboxControlled:s,CheckboxFillStates:n,CheckboxFillStatesDisabled:c,CheckboxFillStatesReadonly:a,CheckboxReactHooksForm:i,__namedExportsOrder:C,default:u},Symbol.toStringTag,{value:"Module"}));export{r as B,n as C,I as S,c as a,a as b,i as c,s as d};
