import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-D04KOQS_.js";import{t as r}from"./jsx-runtime-DmxQi1QM.js";import{C as i,Tt as a,Ut as o,V as s}from"./Enumeration-CmKxqVSy.js";import{t as c}from"./src-DAprgrZT.js";import{n as l,t as u}from"./index.esm-ByghpAdW.js";var d=t({Basic:()=>b,CheckboxControlled:()=>y,CheckboxFillStates:()=>h,CheckboxFillStatesDisabled:()=>g,CheckboxFillStatesReadonly:()=>_,CheckboxReactHooksForm:()=>v,__namedExportsOrder:()=>x,default:()=>m}),f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{f=n(),c(),u(),p=r(),m={title:`Form/Fields/Checkbox`,component:i.Checkbox},h=()=>p.jsxs(o,{gap:`M`,justify:`stretch`,align:`stretch`,children:[p.jsx(i.Checkbox,{name:`checkbox`,label:`Checkbox`}),p.jsx(i.Checkbox,{name:`checkbox`,label:`Indeterminate Checkbox`,indeterminate:!0}),p.jsx(i.Checkbox,{name:`checkbox`,label:`Checked Checkbox`,checked:!0})]}),g=()=>p.jsxs(o,{gap:`M`,justify:`stretch`,align:`stretch`,children:[p.jsx(i.Checkbox,{name:`checkbox`,label:`Checkbox`,disabled:!0}),p.jsx(i.Checkbox,{name:`checkbox`,label:`Indeterminate Checkbox`,indeterminate:!0,disabled:!0}),p.jsx(i.Checkbox,{name:`checkbox`,label:`Checked Checkbox`,checked:!0,disabled:!0})]}),_=()=>p.jsxs(o,{gap:`M`,justify:`stretch`,align:`stretch`,children:[p.jsx(i.Checkbox,{name:`checkbox`,label:`Checkbox`,readOnly:!0}),p.jsx(i.Checkbox,{name:`checkbox`,label:`Indeterminate Checkbox`,indeterminate:!0,readOnly:!0}),p.jsx(i.Checkbox,{name:`checkbox`,label:`Checked Checkbox`,checked:!0,readOnly:!0})]}),v=()=>{let{register:e,handleSubmit:t}=l(),[n,r]=f.useState();return p.jsxs(i,{onSubmit:t(r),children:[n&&p.jsx(s,{title:`Form data`,description:JSON.stringify(n,null,2),withBackground:!0}),p.jsxs(i.Fieldset,{legend:`Pick one or multiple options`,required:!0,children:[p.jsx(i.Checkbox,{label:`Option A`,...e(`option-a`)}),p.jsx(i.Checkbox,{label:`Option B`,checked:!0,...e(`option-b`)})]}),p.jsx(i.Fieldset,{legend:`Pick one or multiple inline options`,required:!0,children:p.jsxs(i.Row,{children:[p.jsx(i.Checkbox,{label:`Inline option A`,...e(`inline-option-a`)}),p.jsx(i.Checkbox,{label:`Inline option B`,checked:!0,...e(`inline-option-b`)})]})}),p.jsxs(i.Fieldset,{legend:`Read only are sent`,required:!0,readOnly:!0,children:[p.jsx(i.Checkbox,{label:`Option C`,...e(`option-c`)}),p.jsx(i.Checkbox,{label:`Option D`,checked:!0,...e(`option-d`)})]}),p.jsxs(i.Fieldset,{legend:`Disabled are not sent`,required:!0,disabled:!0,children:[p.jsx(i.Checkbox,{label:`Option E`,...e(`option-e`,{disabled:!0})}),p.jsx(i.Checkbox,{label:`Option F`,checked:!0,...e(`option-f`,{disabled:!0})})]}),p.jsx(i.Buttons,{children:p.jsx(a,{type:`submit`,onClick:()=>{},children:`Submit`})})]})},y=()=>{let{register:e,watch:t}=l(),n=t(`option-a`);return p.jsxs(i,{children:[p.jsxs(i.Fieldset,{legend:`Control checkbox state`,required:!0,children:[p.jsx(i.Checkbox,{label:`Toggle all`,...e(`option-a`)}),p.jsx(i.Checkbox,{name:`option-b`,label:`Controlled checkbox`,checked:n})]}),p.jsx(i.Buttons,{children:p.jsx(a,{type:`submit`,onClick:()=>{},children:`Submit`})})]})},b=e=>p.jsx(i.Checkbox,{...e}),b.args={label:`Checkbox`,indeterminate:!1,readOnly:!1,disabled:!1},b.argTypes={label:{description:`Checkbox label`,control:{type:`text`}},indeterminate:{description:`Checkbox is indeterminate or  not`,control:{type:`boolean`}},checked:{description:`Checkbox is checked or not`,control:{type:`boolean`}},readOnly:{description:`Checkbox is read only or not`,control:{type:`boolean`}},disabled:{description:`Checkbox is disabled or not`,control:{type:`boolean`}}},x=[`CheckboxFillStates`,`CheckboxFillStatesDisabled`,`CheckboxFillStatesReadonly`,`CheckboxReactHooksForm`,`CheckboxControlled`,`Basic`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Checkbox name="checkbox" label="Checkbox" />
		<Form.Checkbox name="checkbox" label="Indeterminate Checkbox" indeterminate />
		<Form.Checkbox name="checkbox" label="Checked Checkbox" checked />
	</StackVertical>
)`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Checkbox name="checkbox" label="Checkbox" disabled />
		<Form.Checkbox name="checkbox" label="Indeterminate Checkbox" indeterminate disabled />
		<Form.Checkbox name="checkbox" label="Checked Checkbox" checked disabled />
	</StackVertical>
)`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Checkbox name="checkbox" label="Checkbox" readOnly />
		<Form.Checkbox name="checkbox" label="Indeterminate Checkbox" indeterminate readOnly />
		<Form.Checkbox name="checkbox" label="Checked Checkbox" checked readOnly />
	</StackVertical>
)`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`(args: any) => <Form.Checkbox {...args} />`,...b.parameters?.docs?.source}}}})))()}export{_ as a,S as c,g as i,y as n,v as o,h as r,d as s,b as t};