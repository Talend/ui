import{n as e,r as t}from"./rolldown-runtime-CRPlNszT.js";import{t as n}from"./jsx-runtime-L4tNkU3j.js";import{i as r,t as i}from"./lib-esm-Cp8PnGvp.js";var a=t({FormFieldError:()=>c,FormFieldInformation:()=>u,FormFieldPassword:()=>d,FormFieldRequired:()=>l,Usage:()=>f,__namedExportsOrder:()=>p,default:()=>s}),o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{i(),o=n(),s={component:r.Text,title:`Form/Fields/About`},c=()=>o.jsx(r.Text,{label:`Label`,name:`field`,required:!0,hasError:!0,placeholder:`Placeholder`,description:`Error message`}),c.parameters={},l=()=>o.jsxs(r,{children:[o.jsx(r.Text,{label:`Name`,name:`name`,required:!0,value:`Job using JDBC connection`}),o.jsx(r.Textarea,{name:`textarea`,label:`Description`,placeholder:`Describe the job`})]}),l.parameters={},u=()=>o.jsx(r.Text,{label:`Label`,name:`field`,required:!0,placeholder:`Placeholder`,description:`Log level settings are taken into account in Remote Engine version 2.8.3 or above.`}),u.parameters={},d=()=>o.jsx(r.Password,{label:`Label`,required:!0,placeholder:`Placeholder`,link:{href:`#`,children:`Have you lost your password?`},id:`password`,name:`password`}),d.parameters={},f=({field:e,...t})=>{let n=r[e];return o.jsx(n,{...t})},f.args={label:`Label`,field:`Date`,required:!1,disabled:!1,readOnly:!1,hasError:!1,hasWarning:!1,hasSuccess:!1,hasInformation:!1,description:``},f.argTypes={field:{description:`Field`,control:{type:`select`,options:Object.keys(r.Input).filter(e=>/^[A-Z]/.test(e)).concat([`Select`,`Datalist`,`Textarea`])}},required:{description:`Field is required or not`,control:{type:`boolean`}},disabled:{description:`Field is disabled or not`,control:{type:`boolean`}},hasError:{description:`Field has inline message as error`,control:{type:`boolean`}},hasWarning:{description:`Field has inline message as warning`,control:{type:`boolean`}},hasSuccess:{description:`Field has inline message as success`,control:{type:`boolean`}},hasInformation:{description:`Field has inline message as information`,control:{type:`boolean`}},description:{description:`Field inline message`,control:{type:`text`}}},p=[`FormFieldError`,`FormFieldRequired`,`FormFieldInformation`,`FormFieldPassword`,`Usage`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => (
	<Form.Text
		label="Label"
		name="field"
		required
		hasError
		placeholder="Placeholder"
		description="Error message"
	/>
)`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => (
	<Form>
		<Form.Text label="Name" name="name" required value="Job using JDBC connection" />
		<Form.Textarea name="textarea" label="Description" placeholder="Describe the job" />
	</Form>
)`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => (
	<Form.Text
		label="Label"
		name="field"
		required
		placeholder="Placeholder"
		description="Log level settings are taken into account in Remote Engine version 2.8.3 or above."
	/>
)`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => (
	<Form.Password
		label="Label"
		required
		placeholder="Placeholder"
		link={{ href: '#', children: 'Have you lost your password?' }}
		id="password"
		name="password"
	/>
)`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`({ field, ...rest }) => {
	const Component = Form[field];
	return <Component {...rest} />;
}`,...f.parameters?.docs?.source}}}})))()}export{a,l as i,u as n,f as o,d as r,m as s,c as t};