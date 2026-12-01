import{s as d}from"./iframe-P__SIxdb.js";import{j as t}from"./index-DvCtA7I8.js";import"./DialogBackdrop-CvRy8J7i.js";import{F as e,c,B as l,d as u}from"./Skeleton-CclxYZMl.js";import"./useCopyToClipboard-ByuITsm8.js";import"./index-BEN4q5of.js";import"./TalendDesignTokens-JgHEBmOa.js";d();const{action:n}=__STORYBOOK_MODULE_ACTIONS__,m={component:e.Buttons,title:"Form/Buttons"},o=()=>t.jsx(e,{children:t.jsxs(e.Buttons,{children:[t.jsx(u,{variant:"button"}),t.jsx(u,{variant:"button"})]})});o.parameters={};const r=()=>t.jsx(e,{children:t.jsxs(e.Buttons,{children:[t.jsx(c,{onClick:n("Clicked Previous"),children:"Previous"}),t.jsx(c,{onClick:n("Clicked Save"),children:"Save"}),t.jsx(l,{onClick:n("Clicked Submit"),icon:"triangle-circle",children:"Run"})]})});r.parameters={};const i=()=>t.jsx(e,{children:t.jsxs(e.Buttons,{children:[t.jsx(c,{onClick:n("Clicked Previous"),disabled:!0,children:"Previous"}),t.jsx(c,{onClick:n("Clicked Save"),disabled:!0,children:"Save"}),t.jsx(l,{onClick:n("Clicked Submit"),icon:"triangle-circle",isLoading:!0,children:"Run"})]})});i.parameters={};const a=()=>t.jsxs(e,{children:[t.jsxs(e.Fieldset,{legend:"Run job",children:[t.jsx(e.Text,{name:"name",label:"Name",required:!0,placeholder:"Job using JDBC connection"}),t.jsx(e.Textarea,{name:"textarea",label:"Description",placeholder:"Describe the job"})]}),t.jsxs(e.Buttons,{children:[t.jsx(c,{onClick:n("Clicked Previous"),children:"Previous"}),t.jsx(c,{onClick:n("Clicked Save"),children:"Save"}),t.jsx(l,{onClick:n("Clicked Submit"),icon:"triangle-circle",children:"Run"})]})]});a.parameters={};const s=()=>t.jsxs(e,{children:[t.jsxs(e.Fieldset,{legend:"Run job",children:[t.jsx(e.Text,{name:"name",label:"Name",required:!0,placeholder:"Job using JDBC connection"}),t.jsx(e.Textarea,{name:"textarea",label:"Description",placeholder:"Describe the job"})]}),t.jsx(e.Buttons,{children:t.jsx(l,{onClick:n("Clicked Submit"),icon:"triangle-circle",children:"Run"})})]});s.parameters={};const B=["FormButtonsSkeleton","FormButtonsDefault","FormButtonsLoading","FormButtonsOrder","FormButtonsSingle"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => (
	<Form>
		<Form.Buttons>
			<Skeleton variant="button" />
			<Skeleton variant="button" />
		</Form.Buttons>
	</Form>
)`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => (
	<Form>
		<Form.Buttons>
			<ButtonSecondary onClick={action('Clicked Previous')}>Previous</ButtonSecondary>
			<ButtonSecondary onClick={action('Clicked Save')}>Save</ButtonSecondary>
			<ButtonPrimary onClick={action('Clicked Submit')} icon="triangle-circle">
				Run
			</ButtonPrimary>
		</Form.Buttons>
	</Form>
)`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`() => (
	<Form>
		<Form.Buttons>
			<ButtonSecondary onClick={action('Clicked Previous')} disabled>
				Previous
			</ButtonSecondary>
			<ButtonSecondary onClick={action('Clicked Save')} disabled>
				Save
			</ButtonSecondary>
			<ButtonPrimary onClick={action('Clicked Submit')} icon="triangle-circle" isLoading>
				Run
			</ButtonPrimary>
		</Form.Buttons>
	</Form>
)`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => (
	<Form>
		<Form.Fieldset legend="Run job">
			<Form.Text name="name" label="Name" required placeholder="Job using JDBC connection" />
			<Form.Textarea name="textarea" label="Description" placeholder="Describe the job" />
		</Form.Fieldset>
		<Form.Buttons>
			<ButtonSecondary onClick={action('Clicked Previous')}>Previous</ButtonSecondary>
			<ButtonSecondary onClick={action('Clicked Save')}>Save</ButtonSecondary>
			<ButtonPrimary onClick={action('Clicked Submit')} icon="triangle-circle">
				Run
			</ButtonPrimary>
		</Form.Buttons>
	</Form>
)`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => (
	<Form>
		<Form.Fieldset legend="Run job">
			<Form.Text name="name" label="Name" required placeholder="Job using JDBC connection" />
			<Form.Textarea name="textarea" label="Description" placeholder="Describe the job" />
		</Form.Fieldset>
		<Form.Buttons>
			<ButtonPrimary onClick={action('Clicked Submit')} icon="triangle-circle">
				Run
			</ButtonPrimary>
		</Form.Buttons>
	</Form>
)`,...s.parameters?.docs?.source}}};const j=Object.freeze(Object.defineProperty({__proto__:null,FormButtonsDefault:r,FormButtonsLoading:i,FormButtonsOrder:a,FormButtonsSingle:s,FormButtonsSkeleton:o,__namedExportsOrder:B,default:m},Symbol.toStringTag,{value:"Module"}));export{o as F,j as S,r as a,i as b,a as c,s as d};
