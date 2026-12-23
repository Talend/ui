import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./jsx-runtime-x_iW0LEf.js";import{t as r,u as i}from"./src-D2BpvhtI.js";import{Ut as a}from"./Enumeration-CzM-LMHW.js";var o=t({Default:()=>l,Overflow:()=>u,Usage:()=>d,__namedExportsOrder:()=>f,default:()=>c}),s,c,l,u,d,f;function p(){return(p=e((()=>{r(),s=n(),c={title:`Navigation/Stepper/Step`,component:i.Step},l=()=>s.jsxs(a,{gap:`M`,justify:`stretch`,align:`stretch`,children:[s.jsx(i.Step.Skeleton,{}),s.jsx(i.Step.Validated,{"data-index":1,title:`Lorem Ipsum`}),s.jsx(i.Step.InProgress,{"data-index":2,title:`Lorem Ipsum`}),s.jsx(i.Step.Enabled,{"data-index":3,title:`Lorem Ipsum`}),s.jsx(i.Step.Disabled,{"data-index":3,title:`Lorem Ipsum`}),s.jsx(i.Step.Disabled,{tooltip:`Here is why`,"data-index":3,title:`Lorem Ipsum`})]}),u=()=>s.jsxs(a,{gap:`M`,justify:`stretch`,align:`stretch`,children:[s.jsx(i.Step.Validated,{"data-index":1,title:`Lorem Ipsum dolor sit amet non consectetur`}),s.jsx(i.Step.InProgress,{"data-index":2,title:`Lorem Ipsum dolor sit amet non consectetur`}),s.jsx(i.Step.Enabled,{"data-index":3,title:`Lorem Ipsum dolor sit amet non consectetur`}),s.jsx(i.Step.Disabled,{"data-index":3,title:`Lorem Ipsum dolor sit amet non consectetur`}),s.jsx(i.Step.Disabled,{tooltip:`Here is why`,"data-index":3,title:`Lorem Ipsum dolor sit amet non consectetur`})]}),d=({variant:e,index:t,...n})=>{let r=i.Step[e];return r.displayName=`Step.${e}`,s.jsx(r,{"data-index":t,...n})},d.argTypes={variant:{description:`Step variation`,control:{type:`select`},options:[`Skeleton`,`Enabled`,`Validated`,`InProgress`]},index:{description:`Step number`,control:{type:`number`}},title:{description:`Step title`,control:{type:`text`}}},d.args={variant:`Skeleton`,index:1,title:`Lorem ipsum`},f=[`Default`,`Overflow`,`Usage`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Stepper.Step.Skeleton />
		<Stepper.Step.Validated data-index={1} title="Lorem Ipsum" />
		<Stepper.Step.InProgress data-index={2} title="Lorem Ipsum" />
		<Stepper.Step.Enabled data-index={3} title="Lorem Ipsum" />
		<Stepper.Step.Disabled data-index={3} title="Lorem Ipsum" />
		<Stepper.Step.Disabled tooltip="Here is why" data-index={3} title="Lorem Ipsum" />
	</StackVertical>
)`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Stepper.Step.Validated data-index={1} title="Lorem Ipsum dolor sit amet non consectetur" />
		<Stepper.Step.InProgress data-index={2} title="Lorem Ipsum dolor sit amet non consectetur" />
		<Stepper.Step.Enabled data-index={3} title="Lorem Ipsum dolor sit amet non consectetur" />
		<Stepper.Step.Disabled data-index={3} title="Lorem Ipsum dolor sit amet non consectetur" />
		<Stepper.Step.Disabled
			tooltip="Here is why"
			data-index={3}
			title="Lorem Ipsum dolor sit amet non consectetur"
		/>
	</StackVertical>
)`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`({ variant, index, ...props }: any) => {
	const StepComponent = Stepper.Step[variant];
	StepComponent.displayName = \`Step.\${variant}\`;
	return <StepComponent data-index={index} {...props} />;
}`,...d.parameters?.docs?.source}}}})))()}export{p as a,d as i,u as n,o as r,l as t};