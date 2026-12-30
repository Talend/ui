import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-CjhWUvma.js";import{t as r}from"./jsx-runtime-x_iW0LEf.js";import{f as i,i as a,m as o,o as s,t as c}from"./lib-esm-HTXsTqjT.js";import{n as l,t as u}from"./index.esm-BLcihfrF.js";var d=t({ToggleSwitchControlled:()=>v,ToggleSwitchInline:()=>g,ToggleSwitchReactHooksForm:()=>y,ToggleSwitchStates:()=>h,ToggleSwitchWithLongLabel:()=>_,__namedExportsOrder:()=>b,default:()=>m}),f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{f=n(),c(),u(),p=r(),m={title:`Form/Fields/ToggleSwitch`,component:a.ToggleSwitch},h=()=>p.jsxs(o,{gap:`M`,justify:`stretch`,align:`stretch`,children:[p.jsx(a.ToggleSwitch,{placeholder:`Placeholder`,name:`time`,label:`ToggleSwitch`}),p.jsx(a.ToggleSwitch,{placeholder:`Placeholder`,name:`time`,label:`ToggleSwitch disabled`,disabled:!0}),p.jsx(a.ToggleSwitch,{placeholder:`Placeholder`,name:`time`,label:`ToggleSwitch read-only`,readOnly:!0}),p.jsx(a.ToggleSwitch,{name:`time`,label:`ToggleSwitch checked`,defaultChecked:!0}),p.jsx(a.ToggleSwitch,{name:`time`,label:`ToggleSwitch checked disabled`,defaultChecked:!0,disabled:!0}),p.jsx(a.ToggleSwitch,{name:`time`,label:`ToggleSwitch checked read-only`,defaultChecked:!0,readOnly:!0})]}),g=()=>p.jsxs(p.Fragment,{children:[p.jsx(a.ToggleSwitch,{placeholder:`Placeholder`,name:`time`,label:`ToggleSwitch inline`,isInline:!0}),p.jsx(`span`,{children:` `}),p.jsx(a.ToggleSwitch,{placeholder:`Placeholder`,name:`time`,label:`ToggleSwitch inline`,isInline:!0,defaultChecked:!0})]}),_=()=>p.jsx(`div`,{style:{width:`200px`},children:p.jsx(a.ToggleSwitch,{placeholder:`Placeholder`,name:`time`,label:`Label with a lot of content, too much probably, and most certainly enough to generate a line break in this small box.`})}),v=()=>{let{register:e,watch:t}=l(),n=t(`option-a`);return p.jsxs(a,{children:[p.jsxs(a.Fieldset,{legend:`Control switch state`,required:!0,children:[p.jsx(a.ToggleSwitch,{label:`Toggle all`,...e(`option-a`)}),p.jsx(a.ToggleSwitch,{label:`Controlled switch`,checked:n,...e(`option-b`)})]}),p.jsx(a.Buttons,{children:p.jsx(i,{onClick:()=>{},type:`submit`,children:`Submit`})})]})},y=()=>{let{register:e,handleSubmit:t,watch:n}=l(),[r,o]=f.useState(),c=n();return p.jsxs(a,{onSubmit:t(o),children:[r&&p.jsx(s,{title:`Form data`,description:JSON.stringify(r,null,2),withBackground:!0}),p.jsxs(a.Fieldset,{legend:`Enabled`,children:[p.jsx(a.ToggleSwitch,{label:`Option a`,...e(`option-a`),checked:c[`option-a`]}),p.jsx(a.ToggleSwitch,{label:`Option b`,defaultChecked:!0,...e(`option-b`),checked:c[`option-b`]})]}),p.jsxs(a.Fieldset,{legend:`Read only`,readOnly:!0,children:[p.jsx(a.ToggleSwitch,{label:`Option c`,...e(`option-c`),checked:c[`option-c`]}),p.jsx(a.ToggleSwitch,{label:`Option d`,defaultChecked:!0,...e(`option-d`),checked:c[`option-d`]})]}),p.jsxs(a.Fieldset,{legend:`Disabled`,disabled:!0,children:[p.jsx(a.ToggleSwitch,{label:`Option e`,disabled:!0,...e(`option-e`),checked:c[`option-e`]}),p.jsx(a.ToggleSwitch,{label:`Option f`,defaultChecked:!0,disabled:!0,...e(`option-f`),checked:c[`option-f`]})]}),p.jsx(a.Buttons,{children:p.jsx(i,{onClick:()=>{},type:`submit`,children:`Submit`})})]})},b=[`ToggleSwitchStates`,`ToggleSwitchInline`,`ToggleSwitchWithLongLabel`,`ToggleSwitchControlled`,`ToggleSwitchReactHooksForm`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => (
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
)`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => (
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
)`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => (
	<div style={{ width: '200px' }}>
		<Form.ToggleSwitch
			placeholder="Placeholder"
			name="time"
			label="Label with a lot of content, too much probably, and most certainly enough to generate a line break in this small box."
		/>
	</div>
)`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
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
}`,...y.parameters?.docs?.source}}}})))()}export{_ as a,h as i,g as n,d as o,y as r,x as s,v as t};