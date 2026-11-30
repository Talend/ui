import{j as t}from"./index-DvCtA7I8.js";import{r as F}from"./iframe-P__SIxdb.js";import{u as g}from"./index.esm-D_FAtBSo.js";import"./DialogBackdrop-CvRy8J7i.js";import{F as e,A as y,z as R,c as u,B as c}from"./Skeleton-CclxYZMl.js";import"./useCopyToClipboard-ByuITsm8.js";import"./index-BEN4q5of.js";import"./TalendDesignTokens-JgHEBmOa.js";const B={component:e.Fieldset,title:"Form/Fieldset"},o=()=>t.jsxs(e,{children:[t.jsxs(e.Fieldset,{legend:"Frequency",children:[t.jsxs(e.Select,{name:"repeat",label:"Repeat",children:[t.jsx("option",{children:"At specific intervals"}),t.jsx("option",{children:"Foo"}),t.jsx("option",{children:"Bar"})]}),t.jsxs(e.Row,{children:[t.jsx(e.Number,{label:"Minutes",suffix:"minutes",name:"minutes"}),t.jsx(e.Time,{name:"repeat-from",label:"Repeat from",required:!0}),t.jsx(e.Time,{name:"repeat-to",label:"Repeat to",required:!0})]})]}),t.jsxs(e.Buttons,{children:[t.jsx(u,{onClick:()=>{},children:"Cancel"}),t.jsx(c,{type:"submit",onClick:()=>{},children:"Submit"})]})]}),s=()=>t.jsxs(e,{children:[t.jsxs(e.Fieldset,{legend:"Frequency",children:[t.jsxs(e.Select,{name:"repeat",label:"Repeat",children:[t.jsx("option",{children:"At specific intervals"}),t.jsx("option",{children:"Foo"}),t.jsx("option",{children:"Bar"})]}),t.jsxs(e.Row,{children:[t.jsx(e.Number,{label:"Minutes",suffix:"minutes",name:"minutes"}),t.jsx(e.Time,{hasError:!0,name:"repeat-from",label:"Repeat from",required:!0,description:"Repeat from is invalid"}),t.jsx(e.Time,{name:"repeat-to",label:"Repeat to",required:!0})]})]}),t.jsxs(e.Buttons,{children:[t.jsx(u,{onClick:()=>{},children:"Cancel"}),t.jsx(c,{type:"submit",onClick:()=>{},children:"Submit"})]})]}),a=()=>t.jsxs(e,{children:[t.jsxs(e.Fieldset,{legend:"Frequency",children:[t.jsxs(e.Select,{name:"repeat",label:"Repeat",children:[t.jsx("option",{children:"At specific intervals"}),t.jsx("option",{children:"Foo"}),t.jsx("option",{children:"Bar"})]}),t.jsxs(e.Row,{children:[t.jsx(e.Number,{label:"Minutes",suffix:"minutes",name:"minutes"}),t.jsx(e.Time,{hasError:!0,name:"repeat-from",label:"Repeat from",required:!0,description:"Repeat from is invalid"}),t.jsx(e.Time,{hasError:!0,name:"repeat-to",label:"Repeat to",required:!0,description:"Repeat to is invalid"})]})]}),t.jsxs(e.Buttons,{children:[t.jsx(u,{onClick:()=>{},children:"Cancel"}),t.jsx(c,{type:"submit",onClick:()=>{},children:"Submit"})]})]}),m=()=>{const[d,h]=F.useState(null),{register:n,watch:f,handleSubmit:b,unregister:p,formState:x}=g(),{errors:r}=x,l=f("withUser",!1),i=Object.keys(r).length>1;F.useEffect(()=>{l||(p("name"),p("email"))},[l]);const S=j=>{h(JSON.stringify(j))};return t.jsxs(e,{onSubmit:b(S),children:[t.jsxs(e.Fieldset,{legend:"Create an account",children:[i&&t.jsx(e.Row,{children:t.jsx(y,{description:"Every displayed field is required",withBackground:!0})}),d&&t.jsx(e.Row,{children:t.jsx(R,{title:"Form submitted",description:d,withBackground:!0})}),t.jsxs(e.Row,{children:[t.jsx(e.Text,{label:"Account name",suffix:".info",hasError:!!r.accountName,description:!i&&r.accountName?.message||void 0,required:!0,...n("accountName",{required:"This field is required"})}),t.jsx(e.Number,{label:"Slots",hasError:!!r.numberOfSlots,description:!i&&r.numberOfSlots?.message||void 0,required:!0,...n("numberOfSlots",{required:"This field is required"})})]}),t.jsx(e.ToggleSwitch,{label:"Send invite to admin user",...n("withUser"),checked:l})]}),l&&t.jsxs(e.Fieldset,{legend:"Invite admin for this account",children:[t.jsx(e.Text,{label:"Username",hasError:"name"in r&&!!r.name,description:!i&&"name"in r&&r.name?.message||void 0,...n("name",{required:"This field is required"})}),t.jsx(e.Email,{label:"User email",hasError:"email"in r&&!!r.email,description:!i&&"email"in r&&r.email?.message||void 0,...n("email",{required:"This field is required"})})]}),t.jsxs(e.Buttons,{children:[t.jsx(u,{type:"reset",children:"Cancel"}),t.jsx(c,{type:"submit",onClick:()=>{},children:"Submit"})]})]})},q=["Default","Error","Errors","ConditionalFieldset"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => {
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
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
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
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
}`,...a.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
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
}`,...m.parameters?.docs?.source}}};const U=Object.freeze(Object.defineProperty({__proto__:null,ConditionalFieldset:m,Default:o,Error:s,Errors:a,__namedExportsOrder:q,default:B},Symbol.toStringTag,{value:"Module"}));export{m as C,o as D,s as E,U as S,a};
