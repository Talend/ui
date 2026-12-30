import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-D04KOQS_.js";import{t as r}from"./jsx-runtime-DmxQi1QM.js";import{C as i,Tt as a,Ut as o,V as s}from"./Enumeration-CmKxqVSy.js";import{t as c}from"./src-DAprgrZT.js";import{n as l,t as u}from"./index.esm-ByghpAdW.js";var d=t({Basic:()=>y,RadioFillStates:()=>h,RadioFillStatesDisabled:()=>g,RadioFillStatesReadonly:()=>_,RadioReactHooksForm:()=>v,__namedExportsOrder:()=>b,default:()=>m}),f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{f=n(),c(),u(),p=r(),m={title:`Form/Fields/Radio`,component:i.Radio},h=()=>p.jsxs(o,{gap:`M`,justify:`stretch`,align:`stretch`,children:[p.jsx(i.Radio,{name:`radio-one`,value:`option-a`,label:`Radio`}),p.jsx(i.Radio,{name:`radio-one`,value:`option-b`,label:`Checked Radio`,defaultChecked:!0})]}),g=()=>p.jsxs(o,{gap:`M`,justify:`stretch`,align:`stretch`,children:[p.jsx(i.Radio,{name:`radio-two`,value:`option-a`,label:`Radio`,disabled:!0}),p.jsx(i.Radio,{name:`radio-two`,value:`option-b`,label:`Checked Radio`,defaultChecked:!0,disabled:!0})]}),_=()=>p.jsxs(o,{gap:`M`,justify:`stretch`,align:`stretch`,children:[p.jsx(i.Radio,{name:`radio-three`,value:`option-a`,label:`Radio`,readOnly:!0}),p.jsx(i.Radio,{name:`radio-three`,value:`option-b`,label:`Checked Radio`,defaultChecked:!0,readOnly:!0})]}),v=()=>{let{register:e,handleSubmit:t}=l(),[n,r]=f.useState();return p.jsxs(i,{onSubmit:t(r),children:[n&&p.jsx(s,{title:`Form data`,description:JSON.stringify(n,null,2),withBackground:!0}),p.jsxs(i.Fieldset,{legend:`Pick one option`,required:!0,children:[p.jsx(i.Radio,{label:`Option A`,value:`option-a`,...e(`option`)}),p.jsx(i.Radio,{label:`Option B`,value:`option-b`,defaultChecked:!0,...e(`option`)})]}),p.jsx(i.Fieldset,{legend:`Pick one inline option`,required:!0,children:p.jsxs(i.Row,{children:[p.jsx(i.Radio,{label:`Inline option A`,value:`option-a`,...e(`inline-option`)}),p.jsx(i.Radio,{label:`Inline option B`,value:`option-b`,defaultChecked:!0,...e(`inline-option`)})]})}),p.jsxs(i.Fieldset,{legend:`Read only are sent`,required:!0,readOnly:!0,children:[p.jsx(i.Radio,{label:`Option C`,value:`option-c`,...e(`readonly-option`)}),p.jsx(i.Radio,{label:`Option D`,value:`option-d`,checked:!0,...e(`readonly-option`)})]}),p.jsxs(i.Fieldset,{legend:`Disabled are not sent`,required:!0,disabled:!0,children:[p.jsx(i.Radio,{label:`Option E`,value:`option-e`,disabled:!0,...e(`disabled-inline-option`)}),p.jsx(i.Radio,{label:`Option F`,value:`option-f`,checked:!0,disabled:!0,...e(`disabled-inline-option`)})]}),p.jsx(i.Buttons,{children:p.jsx(a,{onClick:()=>{},type:`submit`,children:`Submit`})})]})},y=e=>p.jsx(i.Radio,{...e}),y.args={label:`Radio`,checked:!1,readOnly:!1,disabled:!1},y.argTypes={label:{description:`Radio label`,control:{type:`text`}},checked:{description:`Radio is checked or  not`,control:{type:`boolean`}},readOnly:{description:`Radio is read only or not`,control:{type:`boolean`}},disabled:{description:`Radio is disabled or not`,control:{type:`boolean`}}},b=[`RadioFillStates`,`RadioFillStatesDisabled`,`RadioFillStatesReadonly`,`RadioReactHooksForm`,`Basic`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Radio name="radio-one" value="option-a" label="Radio" />
		<Form.Radio name="radio-one" value="option-b" label="Checked Radio" defaultChecked />
	</StackVertical>
)`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Radio name="radio-two" value="option-a" label="Radio" disabled />
		<Form.Radio name="radio-two" value="option-b" label="Checked Radio" defaultChecked disabled />
	</StackVertical>
)`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Radio name="radio-three" value="option-a" label="Radio" readOnly />
		<Form.Radio name="radio-three" value="option-b" label="Checked Radio" defaultChecked readOnly />
	</StackVertical>
)`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
	const { register, handleSubmit } = useForm<Inputs>();
	const [formData, setFormData] = useState<null | Inputs>();
	return (
		<Form onSubmit={handleSubmit(setFormData)}>
			{formData && (
				<InlineMessageInformation
					title={'Form data'}
					description={JSON.stringify(formData, null, 2)}
					withBackground
				/>
			)}
			<Form.Fieldset legend="Pick one option" required>
				<Form.Radio label="Option A" value="option-a" {...register('option')} />
				<Form.Radio label="Option B" value="option-b" defaultChecked {...register('option')} />
			</Form.Fieldset>
			<Form.Fieldset legend="Pick one inline option" required>
				<Form.Row>
					<Form.Radio label="Inline option A" value="option-a" {...register('inline-option')} />
					<Form.Radio
						label="Inline option B"
						value="option-b"
						defaultChecked
						{...register('inline-option')}
					/>
				</Form.Row>
			</Form.Fieldset>
			<Form.Fieldset legend="Read only are sent" required readOnly>
				<Form.Radio label="Option C" value="option-c" {...register('readonly-option')} />
				<Form.Radio label="Option D" value="option-d" checked {...register('readonly-option')} />
			</Form.Fieldset>
			<Form.Fieldset legend="Disabled are not sent" required disabled>
				<Form.Radio
					label="Option E"
					value="option-e"
					disabled
					{...register('disabled-inline-option')}
				/>
				<Form.Radio
					label="Option F"
					value="option-f"
					checked
					disabled
					{...register('disabled-inline-option')}
				/>
			</Form.Fieldset>
			<Form.Buttons>
				<ButtonPrimary onClick={() => {}} type="submit">
					Submit
				</ButtonPrimary>
			</Form.Buttons>
		</Form>
	);
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`(args: any) => <Form.Radio {...args} />`,...y.parameters?.docs?.source}}}})))()}export{_ as a,g as i,d as n,v as o,h as r,x as s,y as t};