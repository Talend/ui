import{j as t}from"./index-DvCtA7I8.js";import{N as e,D as l}from"./DialogBackdrop-CvRy8J7i.js";import{a as d}from"./Skeleton-CclxYZMl.js";import"./iframe-P__SIxdb.js";import"./useCopyToClipboard-ByuITsm8.js";import"./index-BEN4q5of.js";import"./TalendDesignTokens-JgHEBmOa.js";const S={title:"Navigation/Stepper/Stepper",component:e},p=()=>t.jsxs(e,{children:[t.jsx(e.Step.Validated,{title:"Validated step"}),t.jsx(e.Step.InProgress,{title:"Current step"}),t.jsx(e.Step.Enabled,{title:"Next step"}),t.jsx(e.Step.Enabled,{title:"Next step"})]}),a=()=>t.jsxs(e.Horizontal,{children:[t.jsx(e.Step.Validated,{title:"Validated step"}),t.jsx(e.Step.InProgress,{title:"Current step"}),t.jsx(e.Step.Enabled,{title:"Next step"})]}),s=()=>t.jsxs(d,{gap:"M",justify:"center",align:"center",children:[t.jsx("h4",{children:"Vertical stepper"}),t.jsxs(e,{children:[t.jsx(e.Step.Validated,{title:"Validated step with copy that breaks the width limit"}),t.jsx(e.Step.InProgress,{title:"Current step with copy that breaks the width limit"})]}),t.jsx(l,{}),t.jsx("h4",{children:"Horizontal stepper"}),t.jsxs(e.Horizontal,{children:[t.jsx(e.Step.Validated,{title:"Validated step with copy that breaks the width limit"}),t.jsx(e.Step.InProgress,{title:"Current step with copy that breaks the width limit"})]})]}),r=({variant:i,...o})=>{const n=e[i];return n.displayName=`Stepper.${i}`,t.jsxs(n,{...o,children:[t.jsx(e.Step.Validated,{title:"Validated"}),t.jsx(e.Step.InProgress,{title:"In progress"}),t.jsx(e.Step.Enabled,{title:"Enabled"})]})};r.args={variant:"Vertical",currentStepIndex:1};r.argTypes={variant:{description:"Stepper variation",options:["Vertical","Horizontal"],control:{type:"select"}},currentStepIndex:{description:"Current step index",control:{type:"number"}}};const c=["Vertical","Horizontal","Overflows","Usage"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => (
	<Stepper>
		<Stepper.Step.Validated title="Validated step" />
		<Stepper.Step.InProgress title="Current step" />
		<Stepper.Step.Enabled title="Next step" />
		<Stepper.Step.Enabled title="Next step" />
	</Stepper>
)`,...p.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => (
	<Stepper.Horizontal>
		<Stepper.Step.Validated title="Validated step" />
		<Stepper.Step.InProgress title="Current step" />
		<Stepper.Step.Enabled title="Next step" />
	</Stepper.Horizontal>
)`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => (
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
)`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`({ variant, ...props }: any) => {
	const StepperComponent = Stepper[variant];
	StepperComponent.displayName = \`Stepper.\${variant}\`;
	return (
		<StepperComponent {...props}>
			<Stepper.Step.Validated title="Validated" />
			<Stepper.Step.InProgress title="In progress" />
			<Stepper.Step.Enabled title="Enabled" />
		</StepperComponent>
	);
}`,...r.parameters?.docs?.source}}};const b=Object.freeze(Object.defineProperty({__proto__:null,Horizontal:a,Overflows:s,Usage:r,Vertical:p,__namedExportsOrder:c,default:S},Symbol.toStringTag,{value:"Module"}));export{a as H,s as O,b as S,r as U,p as V};
