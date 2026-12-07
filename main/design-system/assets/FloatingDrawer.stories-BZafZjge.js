import{j as a}from"./index-DtpqkA6i.js";import{r as x}from"./iframe-BKbu-a3j.js";import{Q as e}from"./DialogBackdrop-ZRFkTL_5.js";import{B as p,C as h}from"./Skeleton-DZaLf0Tv.js";import"./useCopyToClipboard-CpF5MEHv.js";import{c as b}from"./index-CXxfuOr6.js";import"./TalendDesignTokens-JgHEBmOa.js";const w="_area_g4lpy_1",y={area:w},s=t=>{const{children:n,className:i,...g}=t;return a.jsx("div",{...g,className:b(y.area,i),children:n})},j={component:e,title:"Navigation/FloatingDrawer",argTypes:{"aria-label":{control:{type:"text"}},visible:{control:{type:"boolean"}},header:{table:{disable:!0}},footer:{table:{disable:!0}},children:{table:{disable:!0}},disclosure:{table:{disable:!0}}},decorators:[t=>a.jsx("div",{style:{position:"relative",height:"500px",overflow:"hidden"},children:a.jsx(t,{})})]},m={"aria-label":"simple label for a11y",header:a.jsx(s,{children:"Heading"}),children:a.jsx(s,{children:"Body"}),footer:a.jsx(s,{children:"Footer"})},f={header:a.jsx(h.Text,{defaultValue:"Haaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",placeholder:"Type something...",label:"Iniline edit that overflows"}),children:a.jsx(h.Textarea,{defaultValue:"Haaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",placeholder:"Type something...",label:"Iniline edit that overflows"})},u={width:"calc(100vw - 1.25rem)",height:"calc(100vh - 1.25rem)"},r=({disclosure:t,visible:n,...i})=>a.jsx(e.Container,{style:u,children:a.jsx(e,{...i,visible:!0})});r.args=m;const o=({disclosure:t,visible:n,...i})=>a.jsx(e.Container,{style:u,children:a.jsx(e,{...i,visible:!0})});o.args=f;const l=()=>a.jsx(e.Container,{style:u,children:a.jsx(e,{...m,disclosure:a.jsx(p,{"data-test":"drawer-disclosure",onClick:()=>{},children:"Open the modal"})})}),v=()=>{const[t,n]=x.useState(!1);return a.jsxs(e.Container,{children:[a.jsx(p,{"data-test":"drawer-disclosure",onClick:()=>n(!t),children:"Open the modal"}),a.jsx(e,{...m,visible:t})]})},c=()=>a.jsx(v,{}),d=()=>a.jsx(e.Container,{children:a.jsx(e,{"aria-label":"usage example",header:a.jsx(s,{children:"Heading"}),footer:a.jsx(s,{children:"Footer"}),disclosure:a.jsx(p,{"data-test":"drawer-disclosure",onClick:()=>{},children:"Open the modal"}),children:a.jsx(s,{children:"Body"})})}),F=["Simple","Overflow","WithDisclosure","WithControlledVisibility","Usage"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`(
	//	props: Omit<FloatingDrawerProps, 'visible' | 'aria-label'>,
	{ disclosure, visible, ...props }: FloatingDrawerProps,
) => (
	<FloatingDrawer.Container style={containerStyle}>
		<FloatingDrawer {...props} visible />
	</FloatingDrawer.Container>
)`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`({
	disclosure,
	visible,
	...props
}: FloatingDrawerProps) => (
	<FloatingDrawer.Container style={containerStyle}>
		<FloatingDrawer {...props} visible />
	</FloatingDrawer.Container>
)`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => (
	<FloatingDrawer.Container style={containerStyle}>
		<FloatingDrawer
			{...defaultProps}
			disclosure={
				<ButtonPrimary data-test="drawer-disclosure" onClick={() => {}}>
					Open the modal
				</ButtonPrimary>
			}
		/>
	</FloatingDrawer.Container>
)`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => (
	<ControlledFloatingDrawer />
)`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => (
	<FloatingDrawer.Container>
		<FloatingDrawer
			aria-label="usage example"
			header={<Area>Heading</Area>}
			footer={<Area>Footer</Area>}
			disclosure={
				<ButtonPrimary data-test="drawer-disclosure" onClick={() => {}}>
					Open the modal
				</ButtonPrimary>
			}
		>
			<Area>Body</Area>
		</FloatingDrawer>
	</FloatingDrawer.Container>
)`,...d.parameters?.docs?.source}}};const A=Object.freeze(Object.defineProperty({__proto__:null,Overflow:o,Simple:r,Usage:d,WithControlledVisibility:c,WithDisclosure:l,__namedExportsOrder:F,default:j},Symbol.toStringTag,{value:"Module"}));export{A as S,d as U,l as W,r as a,c as b};
