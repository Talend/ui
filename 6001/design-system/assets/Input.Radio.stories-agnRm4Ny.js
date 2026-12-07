import{j as t}from"./index-DtpqkA6i.js";import{r as p}from"./iframe-BKbu-a3j.js";import"./DialogBackdrop-ZRFkTL_5.js";import{F as e,a as d,z as m,B as b}from"./Skeleton-DZaLf0Tv.js";import"./useCopyToClipboard-CpF5MEHv.js";import"./index-CXxfuOr6.js";import"./TalendDesignTokens-JgHEBmOa.js";import{u as R}from"./index.esm-DCSOM3du.js";const F={title:"Form/Fields/Radio",component:e.Radio},i=()=>t.jsxs(d,{gap:"M",justify:"stretch",align:"stretch",children:[t.jsx(e.Radio,{name:"radio-one",value:"option-a",label:"Radio"}),t.jsx(e.Radio,{name:"radio-one",value:"option-b",label:"Checked Radio",defaultChecked:!0})]}),n=()=>t.jsxs(d,{gap:"M",justify:"stretch",align:"stretch",children:[t.jsx(e.Radio,{name:"radio-two",value:"option-a",label:"Radio",disabled:!0}),t.jsx(e.Radio,{name:"radio-two",value:"option-b",label:"Checked Radio",defaultChecked:!0,disabled:!0})]}),r=()=>t.jsxs(d,{gap:"M",justify:"stretch",align:"stretch",children:[t.jsx(e.Radio,{name:"radio-three",value:"option-a",label:"Radio",readOnly:!0}),t.jsx(e.Radio,{name:"radio-three",value:"option-b",label:"Checked Radio",defaultChecked:!0,readOnly:!0})]}),l=()=>{const{register:o,handleSubmit:c}=R(),[s,u]=p.useState();return t.jsxs(e,{onSubmit:c(u),children:[s&&t.jsx(m,{title:"Form data",description:JSON.stringify(s,null,2),withBackground:!0}),t.jsxs(e.Fieldset,{legend:"Pick one option",required:!0,children:[t.jsx(e.Radio,{label:"Option A",value:"option-a",...o("option")}),t.jsx(e.Radio,{label:"Option B",value:"option-b",defaultChecked:!0,...o("option")})]}),t.jsx(e.Fieldset,{legend:"Pick one inline option",required:!0,children:t.jsxs(e.Row,{children:[t.jsx(e.Radio,{label:"Inline option A",value:"option-a",...o("inline-option")}),t.jsx(e.Radio,{label:"Inline option B",value:"option-b",defaultChecked:!0,...o("inline-option")})]})}),t.jsxs(e.Fieldset,{legend:"Read only are sent",required:!0,readOnly:!0,children:[t.jsx(e.Radio,{label:"Option C",value:"option-c",...o("readonly-option")}),t.jsx(e.Radio,{label:"Option D",value:"option-d",checked:!0,...o("readonly-option")})]}),t.jsxs(e.Fieldset,{legend:"Disabled are not sent",required:!0,disabled:!0,children:[t.jsx(e.Radio,{label:"Option E",value:"option-e",disabled:!0,...o("disabled-inline-option")}),t.jsx(e.Radio,{label:"Option F",value:"option-f",checked:!0,disabled:!0,...o("disabled-inline-option")})]}),t.jsx(e.Buttons,{children:t.jsx(b,{onClick:()=>{},type:"submit",children:"Submit"})})]})},a=o=>t.jsx(e.Radio,{...o});a.args={label:"Radio",checked:!1,readOnly:!1,disabled:!1};a.argTypes={label:{description:"Radio label",control:{type:"text"}},checked:{description:"Radio is checked or  not",control:{type:"boolean"}},readOnly:{description:"Radio is read only or not",control:{type:"boolean"}},disabled:{description:"Radio is disabled or not",control:{type:"boolean"}}};const h=["RadioFillStates","RadioFillStatesDisabled","RadioFillStatesReadonly","RadioReactHooksForm","Basic"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Radio name="radio-one" value="option-a" label="Radio" />
		<Form.Radio name="radio-one" value="option-b" label="Checked Radio" defaultChecked />
	</StackVertical>
)`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Radio name="radio-two" value="option-a" label="Radio" disabled />
		<Form.Radio name="radio-two" value="option-b" label="Checked Radio" defaultChecked disabled />
	</StackVertical>
)`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Radio name="radio-three" value="option-a" label="Radio" readOnly />
		<Form.Radio name="radio-three" value="option-b" label="Checked Radio" defaultChecked readOnly />
	</StackVertical>
)`,...r.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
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
}`,...l.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"(args: any) => <Form.Radio {...args} />",...a.parameters?.docs?.source}}};const O=Object.freeze(Object.defineProperty({__proto__:null,Basic:a,RadioFillStates:i,RadioFillStatesDisabled:n,RadioFillStatesReadonly:r,RadioReactHooksForm:l,__namedExportsOrder:h,default:F},Symbol.toStringTag,{value:"Module"}));export{a as B,i as R,O as S,n as a,r as b,l as c};
