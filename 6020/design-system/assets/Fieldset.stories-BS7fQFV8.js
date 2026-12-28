import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-CjhWUvma.js";import{t as r}from"./jsx-runtime-x_iW0LEf.js";import{t as i}from"./src-D2BpvhtI.js";import{C as a,Ct as o,F as s,Tt as c,V as l}from"./Enumeration-CzM-LMHW.js";import{n as u,t as d}from"./index.esm-BLcihfrF.js";var f=t({ConditionalFieldset:()=>y,Default:()=>g,Error:()=>_,Errors:()=>v,__namedExportsOrder:()=>b,default:()=>h}),p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{p=n(),d(),i(),m=r(),h={component:a.Fieldset,title:`Form/Fieldset`},g=()=>m.jsxs(a,{children:[m.jsxs(a.Fieldset,{legend:`Frequency`,children:[m.jsxs(a.Select,{name:`repeat`,label:`Repeat`,children:[m.jsx(`option`,{children:`At specific intervals`}),m.jsx(`option`,{children:`Foo`}),m.jsx(`option`,{children:`Bar`})]}),m.jsxs(a.Row,{children:[m.jsx(a.Number,{label:`Minutes`,suffix:`minutes`,name:`minutes`}),m.jsx(a.Time,{name:`repeat-from`,label:`Repeat from`,required:!0}),m.jsx(a.Time,{name:`repeat-to`,label:`Repeat to`,required:!0})]})]}),m.jsxs(a.Buttons,{children:[m.jsx(o,{onClick:()=>{},children:`Cancel`}),m.jsx(c,{type:`submit`,onClick:()=>{},children:`Submit`})]})]}),_=()=>m.jsxs(a,{children:[m.jsxs(a.Fieldset,{legend:`Frequency`,children:[m.jsxs(a.Select,{name:`repeat`,label:`Repeat`,children:[m.jsx(`option`,{children:`At specific intervals`}),m.jsx(`option`,{children:`Foo`}),m.jsx(`option`,{children:`Bar`})]}),m.jsxs(a.Row,{children:[m.jsx(a.Number,{label:`Minutes`,suffix:`minutes`,name:`minutes`}),m.jsx(a.Time,{hasError:!0,name:`repeat-from`,label:`Repeat from`,required:!0,description:`Repeat from is invalid`}),m.jsx(a.Time,{name:`repeat-to`,label:`Repeat to`,required:!0})]})]}),m.jsxs(a.Buttons,{children:[m.jsx(o,{onClick:()=>{},children:`Cancel`}),m.jsx(c,{type:`submit`,onClick:()=>{},children:`Submit`})]})]}),v=()=>m.jsxs(a,{children:[m.jsxs(a.Fieldset,{legend:`Frequency`,children:[m.jsxs(a.Select,{name:`repeat`,label:`Repeat`,children:[m.jsx(`option`,{children:`At specific intervals`}),m.jsx(`option`,{children:`Foo`}),m.jsx(`option`,{children:`Bar`})]}),m.jsxs(a.Row,{children:[m.jsx(a.Number,{label:`Minutes`,suffix:`minutes`,name:`minutes`}),m.jsx(a.Time,{hasError:!0,name:`repeat-from`,label:`Repeat from`,required:!0,description:`Repeat from is invalid`}),m.jsx(a.Time,{hasError:!0,name:`repeat-to`,label:`Repeat to`,required:!0,description:`Repeat to is invalid`})]})]}),m.jsxs(a.Buttons,{children:[m.jsx(o,{onClick:()=>{},children:`Cancel`}),m.jsx(c,{type:`submit`,onClick:()=>{},children:`Submit`})]})]}),y=()=>{let[e,t]=p.useState(null),{register:n,watch:r,handleSubmit:i,unregister:d,formState:f}=u(),{errors:h}=f,g=r(`withUser`,!1),_=Object.keys(h).length>1;return p.useEffect(()=>{g||(d(`name`),d(`email`))},[g]),m.jsxs(a,{onSubmit:i(e=>{t(JSON.stringify(e))}),children:[m.jsxs(a.Fieldset,{legend:`Create an account`,children:[_&&m.jsx(a.Row,{children:m.jsx(s,{description:`Every displayed field is required`,withBackground:!0})}),e&&m.jsx(a.Row,{children:m.jsx(l,{title:`Form submitted`,description:e,withBackground:!0})}),m.jsxs(a.Row,{children:[m.jsx(a.Text,{label:`Account name`,suffix:`.info`,hasError:!!h.accountName,description:!_&&h.accountName?.message||void 0,required:!0,...n(`accountName`,{required:`This field is required`})}),m.jsx(a.Number,{label:`Slots`,hasError:!!h.numberOfSlots,description:!_&&h.numberOfSlots?.message||void 0,required:!0,...n(`numberOfSlots`,{required:`This field is required`})})]}),m.jsx(a.ToggleSwitch,{label:`Send invite to admin user`,...n(`withUser`),checked:g})]}),g&&m.jsxs(a.Fieldset,{legend:`Invite admin for this account`,children:[m.jsx(a.Text,{label:`Username`,hasError:`name`in h&&!!h.name,description:!_&&`name`in h&&h.name?.message||void 0,...n(`name`,{required:`This field is required`})}),m.jsx(a.Email,{label:`User email`,hasError:`email`in h&&!!h.email,description:!_&&`email`in h&&h.email?.message||void 0,...n(`email`,{required:`This field is required`})})]}),m.jsxs(a.Buttons,{children:[m.jsx(o,{type:`reset`,children:`Cancel`}),m.jsx(c,{type:`submit`,onClick:()=>{},children:`Submit`})]})]})},b=[`Default`,`Error`,`Errors`,`ConditionalFieldset`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => {
	return (
		<Form>
			<Form.Fieldset legend="Frequency">
				<Form.Select name="repeat" label="Repeat">
					<option>At specific intervals</option>
					<option>Foo</option>
					<option>Bar</option>
				</Form.Select>
				<Form.Row>
					<Form.Number label="Minutes" suffix="minutes" name="minutes" />
					<Form.Time name="repeat-from" label="Repeat from" required />
					<Form.Time name="repeat-to" label="Repeat to" required />
				</Form.Row>
			</Form.Fieldset>
			<Form.Buttons>
				<ButtonSecondary onClick={() => {}}>Cancel</ButtonSecondary>
				<ButtonPrimary type="submit" onClick={() => {}}>
					Submit
				</ButtonPrimary>
			</Form.Buttons>
		</Form>
	);
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => {
	return (
		<Form>
			<Form.Fieldset legend="Frequency">
				<Form.Select name="repeat" label="Repeat">
					<option>At specific intervals</option>
					<option>Foo</option>
					<option>Bar</option>
				</Form.Select>
				<Form.Row>
					<Form.Number label="Minutes" suffix="minutes" name="minutes" />
					<Form.Time
						hasError
						name="repeat-from"
						label="Repeat from"
						required
						description="Repeat from is invalid"
					/>
					<Form.Time name="repeat-to" label="Repeat to" required />
				</Form.Row>
			</Form.Fieldset>
			<Form.Buttons>
				<ButtonSecondary onClick={() => {}}>Cancel</ButtonSecondary>
				<ButtonPrimary type="submit" onClick={() => {}}>
					Submit
				</ButtonPrimary>
			</Form.Buttons>
		</Form>
	);
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
	return (
		<Form>
			<Form.Fieldset legend="Frequency">
				<Form.Select name="repeat" label="Repeat">
					<option>At specific intervals</option>
					<option>Foo</option>
					<option>Bar</option>
				</Form.Select>
				<Form.Row>
					<Form.Number label="Minutes" suffix="minutes" name="minutes" />
					<Form.Time
						hasError
						name="repeat-from"
						label="Repeat from"
						required
						description="Repeat from is invalid"
					/>
					<Form.Time
						hasError
						name="repeat-to"
						label="Repeat to"
						required
						description="Repeat to is invalid"
					/>
				</Form.Row>
			</Form.Fieldset>
			<Form.Buttons>
				<ButtonSecondary onClick={() => {}}>Cancel</ButtonSecondary>
				<ButtonPrimary type="submit" onClick={() => {}}>
					Submit
				</ButtonPrimary>
			</Form.Buttons>
		</Form>
	);
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
	const [formData, setFormData] = useState<string | null>(null);
	const { register, watch, handleSubmit, unregister, formState } = useForm<FormDataWithUser>();
	const { errors } = formState;

	const withUserFormSelection = watch('withUser', false);
	const hasMultipleErrors = Object.keys(errors).length > 1;

	useEffect(() => {
		if (!withUserFormSelection) {
			unregister('name');
			unregister('email');
		}
	}, [withUserFormSelection]);

	const onSubmit = (data: FormDataWithUser) => {
		setFormData(JSON.stringify(data));
	};

	return (
		<Form onSubmit={handleSubmit(onSubmit)}>
			<Form.Fieldset legend="Create an account">
				{hasMultipleErrors && (
					<Form.Row>
						<InlineMessageDestructive
							description="Every displayed field is required"
							withBackground
						/>
					</Form.Row>
				)}
				{formData && (
					<Form.Row>
						<InlineMessageInformation
							title="Form submitted"
							description={formData}
							withBackground
						/>
					</Form.Row>
				)}
				<Form.Row>
					<Form.Text
						label="Account name"
						suffix=".info"
						hasError={!!errors.accountName}
						description={(!hasMultipleErrors && errors.accountName?.message) || undefined}
						required
						{...register('accountName', { required: 'This field is required' })}
					/>
					<Form.Number
						label="Slots"
						hasError={!!errors.numberOfSlots}
						description={(!hasMultipleErrors && errors.numberOfSlots?.message) || undefined}
						required
						{...register('numberOfSlots', { required: 'This field is required' })}
					/>
				</Form.Row>
				<Form.ToggleSwitch
					label="Send invite to admin user"
					{...register('withUser')}
					checked={withUserFormSelection}
				/>
			</Form.Fieldset>
			{withUserFormSelection && (
				<Form.Fieldset legend="Invite admin for this account">
					<Form.Text
						label="Username"
						hasError={'name' in errors && !!errors.name}
						description={
							(!hasMultipleErrors && 'name' in errors && errors.name?.message) || undefined
						}
						{...register('name', { required: 'This field is required' })}
					/>
					<Form.Email
						label="User email"
						hasError={'email' in errors && !!errors.email}
						description={
							(!hasMultipleErrors && 'email' in errors && errors.email?.message) || undefined
						}
						{...register('email', { required: 'This field is required' })}
					/>
				</Form.Fieldset>
			)}
			<Form.Buttons>
				<ButtonSecondary type="reset">Cancel</ButtonSecondary>
				<ButtonPrimary type="submit" onClick={() => {}}>
					Submit
				</ButtonPrimary>
			</Form.Buttons>
		</Form>
	);
}`,...y.parameters?.docs?.source}}}})))()}export{f as a,v as i,g as n,x as o,_ as r,y as t};