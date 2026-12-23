import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{N as n,P as r}from"./iframe-CjhWUvma.js";import{t as i}from"./jsx-runtime-x_iW0LEf.js";import{t as a}from"./src-D2BpvhtI.js";import{C as o,Ct as s,Tt as c,a as l}from"./Enumeration-CzM-LMHW.js";var u=t({FormButtonsDefault:()=>h,FormButtonsLoading:()=>g,FormButtonsOrder:()=>_,FormButtonsSingle:()=>v,FormButtonsSkeleton:()=>m,__namedExportsOrder:()=>y,default:()=>p}),d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),a(),d=i(),r(),{action:f}=__STORYBOOK_MODULE_ACTIONS__,p={component:o.Buttons,title:`Form/Buttons`},m=()=>d.jsx(o,{children:d.jsxs(o.Buttons,{children:[d.jsx(l,{variant:`button`}),d.jsx(l,{variant:`button`})]})}),m.parameters={},h=()=>d.jsx(o,{children:d.jsxs(o.Buttons,{children:[d.jsx(s,{onClick:f(`Clicked Previous`),children:`Previous`}),d.jsx(s,{onClick:f(`Clicked Save`),children:`Save`}),d.jsx(c,{onClick:f(`Clicked Submit`),icon:`triangle-circle`,children:`Run`})]})}),h.parameters={},g=()=>d.jsx(o,{children:d.jsxs(o.Buttons,{children:[d.jsx(s,{onClick:f(`Clicked Previous`),disabled:!0,children:`Previous`}),d.jsx(s,{onClick:f(`Clicked Save`),disabled:!0,children:`Save`}),d.jsx(c,{onClick:f(`Clicked Submit`),icon:`triangle-circle`,isLoading:!0,children:`Run`})]})}),g.parameters={},_=()=>d.jsxs(o,{children:[d.jsxs(o.Fieldset,{legend:`Run job`,children:[d.jsx(o.Text,{name:`name`,label:`Name`,required:!0,placeholder:`Job using JDBC connection`}),d.jsx(o.Textarea,{name:`textarea`,label:`Description`,placeholder:`Describe the job`})]}),d.jsxs(o.Buttons,{children:[d.jsx(s,{onClick:f(`Clicked Previous`),children:`Previous`}),d.jsx(s,{onClick:f(`Clicked Save`),children:`Save`}),d.jsx(c,{onClick:f(`Clicked Submit`),icon:`triangle-circle`,children:`Run`})]})]}),_.parameters={},v=()=>d.jsxs(o,{children:[d.jsxs(o.Fieldset,{legend:`Run job`,children:[d.jsx(o.Text,{name:`name`,label:`Name`,required:!0,placeholder:`Job using JDBC connection`}),d.jsx(o.Textarea,{name:`textarea`,label:`Description`,placeholder:`Describe the job`})]}),d.jsx(o.Buttons,{children:d.jsx(c,{onClick:f(`Clicked Submit`),icon:`triangle-circle`,children:`Run`})})]}),v.parameters={},y=[`FormButtonsSkeleton`,`FormButtonsDefault`,`FormButtonsLoading`,`FormButtonsOrder`,`FormButtonsSingle`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => (
	<Form>
		<Form.Buttons>
			<Skeleton variant="button" />
			<Skeleton variant="button" />
		</Form.Buttons>
	</Form>
)`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => (
	<Form>
		<Form.Buttons>
			<ButtonSecondary onClick={action('Clicked Previous')}>Previous</ButtonSecondary>
			<ButtonSecondary onClick={action('Clicked Save')}>Save</ButtonSecondary>
			<ButtonPrimary onClick={action('Clicked Submit')} icon="triangle-circle">
				Run
			</ButtonPrimary>
		</Form.Buttons>
	</Form>
)`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => (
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
)`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => (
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
)`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => (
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
)`,...v.parameters?.docs?.source}}}})))()}export{m as a,v as i,g as n,u as o,_ as r,b as s,h as t};