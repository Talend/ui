import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{M as r}from"./iframe-CjhWUvma.js";import{t as i}from"./jsx-runtime-x_iW0LEf.js";import{t as a}from"./classnames-CNnCuON2.js";import{i as o,t as s}from"./src-D2BpvhtI.js";import{Tt as c,x as l}from"./Enumeration-CzM-LMHW.js";var u,d;function f(){return(f=t((()=>{u=`_area_g4lpy_1`,d={area:u}})))()}var p,m,h;function g(){return(g=t((()=>{p=e(a()),f(),m=i(),h=e=>{let{children:t,className:n,...r}=e;return m.jsx(`div`,{...r,className:(0,p.default)(d.area,n),children:t})}})))()}var _=n({Overflow:()=>T,Simple:()=>w,Usage:()=>k,WithControlledVisibility:()=>O,WithDisclosure:()=>E,__namedExportsOrder:()=>A,default:()=>b}),v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=t((()=>{v=r(),s(),g(),y=i(),b={component:o,title:`Navigation/FloatingDrawer`,argTypes:{"aria-label":{control:{type:`text`}},visible:{control:{type:`boolean`}},header:{table:{disable:!0}},footer:{table:{disable:!0}},children:{table:{disable:!0}},disclosure:{table:{disable:!0}}},decorators:[e=>y.jsx(`div`,{style:{position:`relative`,height:`500px`,overflow:`hidden`},children:y.jsx(e,{})})]},x={"aria-label":`simple label for a11y`,header:y.jsx(h,{children:`Heading`}),children:y.jsx(h,{children:`Body`}),footer:y.jsx(h,{children:`Footer`})},S={header:y.jsx(l.Text,{defaultValue:`Haaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`,placeholder:`Type something...`,label:`Iniline edit that overflows`}),children:y.jsx(l.Textarea,{defaultValue:`Haaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa`,placeholder:`Type something...`,label:`Iniline edit that overflows`})},C={width:`calc(100vw - 1.25rem)`,height:`calc(100vh - 1.25rem)`},w=({disclosure:e,visible:t,...n})=>y.jsx(o.Container,{style:C,children:y.jsx(o,{...n,visible:!0})}),w.args=x,T=({disclosure:e,visible:t,...n})=>y.jsx(o.Container,{style:C,children:y.jsx(o,{...n,visible:!0})}),T.args=S,E=()=>y.jsx(o.Container,{style:C,children:y.jsx(o,{...x,disclosure:y.jsx(c,{"data-test":`drawer-disclosure`,onClick:()=>{},children:`Open the modal`})})}),D=()=>{let[e,t]=v.useState(!1);return y.jsxs(o.Container,{children:[y.jsx(c,{"data-test":`drawer-disclosure`,onClick:()=>t(!e),children:`Open the modal`}),y.jsx(o,{...x,visible:e})]})},O=()=>y.jsx(D,{}),k=()=>y.jsx(o.Container,{children:y.jsx(o,{"aria-label":`usage example`,header:y.jsx(h,{children:`Heading`}),footer:y.jsx(h,{children:`Footer`}),disclosure:y.jsx(c,{"data-test":`drawer-disclosure`,onClick:()=>{},children:`Open the modal`}),children:y.jsx(h,{children:`Body`})})}),A=[`Simple`,`Overflow`,`WithDisclosure`,`WithControlledVisibility`,`Usage`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`(
	//	props: Omit<FloatingDrawerProps, 'visible' | 'aria-label'>,
	{ disclosure, visible, ...props }: FloatingDrawerProps,
) => (
	<FloatingDrawer.Container style={containerStyle}>
		<FloatingDrawer {...props} visible />
	</FloatingDrawer.Container>
)`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`({
	disclosure,
	visible,
	...props
}: FloatingDrawerProps) => (
	<FloatingDrawer.Container style={containerStyle}>
		<FloatingDrawer {...props} visible />
	</FloatingDrawer.Container>
)`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`() => (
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
)`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`() => (
	<ControlledFloatingDrawer />
)`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`() => (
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
)`,...k.parameters?.docs?.source}}}})))()}export{E as a,O as i,w as n,j as o,k as r,_ as t};