import{n as e,r as t}from"./rolldown-runtime-CRPlNszT.js";import{t as n}from"./jsx-runtime-L4tNkU3j.js";import{Wt as r,t as i,u as a}from"./src-C34gmjWH.js";import{Ut as o}from"./Enumeration-OpkEQApV.js";var s=t({Horizontal:()=>d,Overflows:()=>f,Usage:()=>p,Vertical:()=>u,__namedExportsOrder:()=>m,default:()=>l}),c,l,u,d,f,p,m;function h(){return(h=e((()=>{i(),c=n(),l={title:`Navigation/Stepper/Stepper`,component:a},u=()=>c.jsxs(a,{children:[c.jsx(a.Step.Validated,{title:`Validated step`}),c.jsx(a.Step.InProgress,{title:`Current step`}),c.jsx(a.Step.Enabled,{title:`Next step`}),c.jsx(a.Step.Enabled,{title:`Next step`})]}),d=()=>c.jsxs(a.Horizontal,{children:[c.jsx(a.Step.Validated,{title:`Validated step`}),c.jsx(a.Step.InProgress,{title:`Current step`}),c.jsx(a.Step.Enabled,{title:`Next step`})]}),f=()=>c.jsxs(o,{gap:`M`,justify:`center`,align:`center`,children:[c.jsx(`h4`,{children:`Vertical stepper`}),c.jsxs(a,{children:[c.jsx(a.Step.Validated,{title:`Validated step with copy that breaks the width limit`}),c.jsx(a.Step.InProgress,{title:`Current step with copy that breaks the width limit`})]}),c.jsx(r,{}),c.jsx(`h4`,{children:`Horizontal stepper`}),c.jsxs(a.Horizontal,{children:[c.jsx(a.Step.Validated,{title:`Validated step with copy that breaks the width limit`}),c.jsx(a.Step.InProgress,{title:`Current step with copy that breaks the width limit`})]})]}),p=({variant:e,...t})=>{let n=a[e];return n.displayName=`Stepper.${e}`,c.jsxs(n,{...t,children:[c.jsx(a.Step.Validated,{title:`Validated`}),c.jsx(a.Step.InProgress,{title:`In progress`}),c.jsx(a.Step.Enabled,{title:`Enabled`})]})},p.args={variant:`Vertical`,currentStepIndex:1},p.argTypes={variant:{description:`Stepper variation`,options:[`Vertical`,`Horizontal`],control:{type:`select`}},currentStepIndex:{description:`Current step index`,control:{type:`number`}}},m=[`Vertical`,`Horizontal`,`Overflows`,`Usage`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => (
	<Stepper>
		<Stepper.Step.Validated title="Validated step" />
		<Stepper.Step.InProgress title="Current step" />
		<Stepper.Step.Enabled title="Next step" />
		<Stepper.Step.Enabled title="Next step" />
	</Stepper>
)`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => (
	<Stepper.Horizontal>
		<Stepper.Step.Validated title="Validated step" />
		<Stepper.Step.InProgress title="Current step" />
		<Stepper.Step.Enabled title="Next step" />
	</Stepper.Horizontal>
)`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="center" align="center">
		<h4>Vertical stepper</h4>
		<Stepper>
			<Stepper.Step.Validated title="Validated step with copy that breaks the width limit" />
			<Stepper.Step.InProgress title="Current step with copy that breaks the width limit" />
		</Stepper>
		<Divider />
		<h4>Horizontal stepper</h4>
		<Stepper.Horizontal>
			<Stepper.Step.Validated title="Validated step with copy that breaks the width limit" />
			<Stepper.Step.InProgress title="Current step with copy that breaks the width limit" />
		</Stepper.Horizontal>
	</StackVertical>
)`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`({ variant, ...props }: any) => {
	const StepperComponent = Stepper[variant];
	StepperComponent.displayName = \`Stepper.\${variant}\`;
	return (
		<StepperComponent {...props}>
			<Stepper.Step.Validated title="Validated" />
			<Stepper.Step.InProgress title="In progress" />
			<Stepper.Step.Enabled title="Enabled" />
		</StepperComponent>
	);
}`,...p.parameters?.docs?.source}}}})))()}export{u as a,p as i,f as n,h as o,s as r,d as t};