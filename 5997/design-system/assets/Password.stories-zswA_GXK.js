import{j as s}from"./index-DtpqkA6i.js";import"./DialogBackdrop-ZRFkTL_5.js";import{F as a,a as o}from"./Skeleton-DZaLf0Tv.js";import"./iframe-BKbu-a3j.js";import"./useCopyToClipboard-CpF5MEHv.js";import"./index-CXxfuOr6.js";import"./TalendDesignTokens-JgHEBmOa.js";const l={title:"Form/Fields/Password",component:a.Password},t={render:d=>s.jsx(a.Password,{label:"Password",...d,name:"password",id:"password"})},e={render:d=>s.jsx(a.Password,{label:"Password",...d,name:"password",id:"password",defaultValue:"defaultPassword"})},r=()=>s.jsxs(o,{gap:"M",justify:"stretch",align:"stretch",children:[s.jsx(a.Password,{name:"password",label:"Password field"}),s.jsx(a.Password,{name:"password",label:"Password field disabled",disabled:!0}),s.jsx(a.Password,{name:"password",label:"Password field",readOnly:!0}),s.jsx(a.Password,{name:"password",label:"Password field filled",defaultValue:"TalendPassword2012"}),s.jsx(a.Password,{name:"password",label:"Password field filled disabled",disabled:!0,defaultValue:"TalendPassword2012"}),s.jsx(a.Password,{name:"password",label:"Password field filled read-only",readOnly:!0,defaultValue:"TalendPassword2012"}),s.jsx(a.Password,{name:"password",label:"Password with link",defaultValue:"TalendPassword2012",link:{href:"https://talend.com/reset/password",children:"Need help to log in?"}})]}),n=["Default","Filled","Password"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<Form.Password label="Password" {...props} name="password" id="password" />
	),
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
	render: (props: Story) => (
		<Form.Password
			label="Password"
			{...props}
			name="password"
			id="password"
			defaultValue="defaultPassword"
		/>
	),
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.Password name="password" label="Password field" />
		<Form.Password name="password" label="Password field disabled" disabled />
		<Form.Password name="password" label="Password field" readOnly />
		<Form.Password
			name="password"
			label="Password field filled"
			defaultValue="TalendPassword2012"
		/>
		<Form.Password
			name="password"
			label="Password field filled disabled"
			disabled
			defaultValue="TalendPassword2012"
		/>
		<Form.Password
			name="password"
			label="Password field filled read-only"
			readOnly
			defaultValue="TalendPassword2012"
		/>
		<Form.Password
			name="password"
			label="Password with link"
			defaultValue="TalendPassword2012"
			link={{
				href: 'https://talend.com/reset/password',
				children: 'Need help to log in?',
			}}
		/>
	</StackVertical>
)`,...r.parameters?.docs?.source}}};const f=Object.freeze(Object.defineProperty({__proto__:null,Default:t,Filled:e,Password:r,__namedExportsOrder:n,default:l},Symbol.toStringTag,{value:"Module"}));export{r as P,f as S};
