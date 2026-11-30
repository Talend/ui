import{j as o}from"./index-DvCtA7I8.js";import"./iframe-P__SIxdb.js";import{F as e}from"./Dialog-Dh-ijj4V.js";import"./index-BEN4q5of.js";import"./useCopyToClipboard-ByuITsm8.js";import"./TalendDesignTokens-JgHEBmOa.js";const c={component:e.Text,title:"Form/Fields/About"},a=()=>o.jsx(e.Text,{label:"Label",name:"field",required:!0,hasError:!0,placeholder:"Placeholder",description:"Error message"});a.parameters={};const t=()=>o.jsxs(e,{children:[o.jsx(e.Text,{label:"Name",name:"name",required:!0,value:"Job using JDBC connection"}),o.jsx(e.Textarea,{name:"textarea",label:"Description",placeholder:"Describe the job"})]});t.parameters={};const s=()=>o.jsx(e.Text,{label:"Label",name:"field",required:!0,placeholder:"Placeholder",description:"Log level settings are taken into account in Remote Engine version 2.8.3 or above."});s.parameters={};const n=()=>o.jsx(e.Password,{label:"Label",required:!0,placeholder:"Placeholder",link:{href:"#",children:"Have you lost your password?"},id:"password",name:"password"});n.parameters={};const r=({field:i,...l})=>{const d=e[i];return o.jsx(d,{...l})};r.args={label:"Label",field:"Date",required:!1,disabled:!1,readOnly:!1,hasError:!1,hasWarning:!1,hasSuccess:!1,hasInformation:!1,description:""};r.argTypes={field:{description:"Field",control:{type:"select",options:Object.keys(e.Input).filter(i=>/^[A-Z]/.test(i)).concat(["Select","Datalist","Textarea"])}},required:{description:"Field is required or not",control:{type:"boolean"}},disabled:{description:"Field is disabled or not",control:{type:"boolean"}},hasError:{description:"Field has inline message as error",control:{type:"boolean"}},hasWarning:{description:"Field has inline message as warning",control:{type:"boolean"}},hasSuccess:{description:"Field has inline message as success",control:{type:"boolean"}},hasInformation:{description:"Field has inline message as information",control:{type:"boolean"}},description:{description:"Field inline message",control:{type:"text"}}};const m=["FormFieldError","FormFieldRequired","FormFieldInformation","FormFieldPassword","Usage"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => (
	<Form.Text
		label="Label"
		name="field"
		required
		hasError
		placeholder="Placeholder"
		description="Error message"
	/>
)`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`() => (
	<Form>
		<Form.Text label="Name" name="name" required value="Job using JDBC connection" />
		<Form.Textarea name="textarea" label="Description" placeholder="Describe the job" />
	</Form>
)`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => (
	<Form.Text
		label="Label"
		name="field"
		required
		placeholder="Placeholder"
		description="Log level settings are taken into account in Remote Engine version 2.8.3 or above."
	/>
)`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => (
	<Form.Password
		label="Label"
		required
		placeholder="Placeholder"
		link={{ href: '#', children: 'Have you lost your password?' }}
		id="password"
		name="password"
	/>
)`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`({ field, ...rest }) => {
	const Component = Form[field];
	return <Component {...rest} />;
}`,...r.parameters?.docs?.source}}};const f=Object.freeze(Object.defineProperty({__proto__:null,FormFieldError:a,FormFieldInformation:s,FormFieldPassword:n,FormFieldRequired:t,Usage:r,__namedExportsOrder:m,default:c},Symbol.toStringTag,{value:"Module"}));export{a as F,f as S,r as U,t as a,s as b,n as c};
