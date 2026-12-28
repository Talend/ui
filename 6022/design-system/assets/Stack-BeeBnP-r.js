import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,L as n,a as r,f as i,r as a,u as o}from"./blocks-D5ODihs1.js";import{t as s}from"./jsx-runtime-x_iW0LEf.js";import{n as c,t as l}from"./Status.block-lLtyrMR6.js";import{a as u,i as d,n as f,o as p,r as m,s as h,t as g}from"./Stack.stories-DIquXH1Z.js";function _(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...n(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(o,{of:m,title:`Layout/Stack`}),`
`,y.jsx(l,{id:`stack`}),`
`,y.jsx(t.h1,{id:`stack-aka-autolayout`,children:`Stack (aka "Autolayout")`}),`
`,y.jsxs(t.p,{children:[y.jsx(t.code,{children:`StackVertical`}),` and `,y.jsx(t.code,{children:`StackHorizontal`}),` are opinionated layout components. They serve has wrappers for most layout needs that would otherwise require manual CSS.`]}),`
`,y.jsxs(t.p,{children:[y.jsx(t.code,{children:`Stacks`}),` limit margin and padding options to design tokens, rather than allowing arbitrary values.`]}),`
`,y.jsxs(t.p,{children:[`It is built around a `,y.jsx(t.code,{children:`StrackPrimitive`}),` private component for composition.`]}),`
`,y.jsx(t.h2,{id:`style`,children:`Style`}),`
`,y.jsx(t.p,{children:`NA`}),`
`,y.jsx(t.h2,{id:`states`,children:`States`}),`
`,y.jsx(t.p,{children:`NA`}),`
`,y.jsx(t.h2,{id:`interactions`,children:`Interactions`}),`
`,y.jsx(t.p,{children:`NA`}),`
`,y.jsx(t.h2,{id:`content`,children:`Content`}),`
`,y.jsxs(t.p,{children:[y.jsx(t.code,{children:`StackVertical`}),` and `,y.jsx(t.code,{children:`StackHorizontal`}),` accept any children as long as they are valid React children types.`]}),`
`,y.jsxs(t.p,{children:[`If you need to override the positional behavior of a child element, use the `,y.jsx(t.code,{children:`StackItem`}),` component:`]}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-tsx`,children:`<StackVertical gap="XS" as="ul">
	<li>List entry</li>
	<StackItem as="li" align="center" grow>
		List entry 2
	</StackItem>
	<li>List entry 3</li>
</StackVertical>
`})}),`
`,y.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,y.jsx(t.p,{children:`Simply import the appropriate Stack and start composing your layout.`}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-tsx`,children:`import { Button, StackHorizontal } from '../../';

function myComponent() {
	return (
		<StackHorizontal padding="S" gap="S" align="start" justify="start">
			<p>
				Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
				labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
				laboris nisi ut aliquip ex ea commodo consequat.
			</p>
			<Button.Primary onClick={clickHandler}>Click here</Button.Primary>
		</StackHorizontal>
	);
}
`})}),`
`,y.jsx(t.h3,{id:`simple-stackhorizontal`,children:`Simple StackHorizontal`}),`
`,y.jsx(a,{of:d}),`
`,y.jsx(r,{of:d}),`
`,y.jsx(t.h3,{id:`simple-stackhorizontal-with-complex-spacing`,children:`Simple StackHorizontal with complex spacing`}),`
`,y.jsxs(t.p,{children:[`Spacing can also be set as an object `,y.jsx(t.code,{children:`{ x: SizeToken, y: SizeToken }`}),` or `,y.jsx(t.code,{children:`{top: SizeToken, left: SizeToken, right: SizeToken, bottom: SizeToken}`}),` like this:`]}),`
`,y.jsx(a,{of:u}),`
`,y.jsx(r,{of:u}),`
`,y.jsx(t.p,{children:`You do need to set all the values for each of these objects when using them.`}),`
`,y.jsx(t.h3,{id:`simple-stackvertical`,children:`Simple StackVertical`}),`
`,y.jsx(a,{of:p}),`
`,y.jsx(r,{of:p}),`
`,y.jsx(t.h3,{id:`nesting-stacks-to-compose-a-layout`,children:`Nesting Stacks to compose a layout`}),`
`,y.jsx(a,{of:g}),`
`,y.jsx(t.h3,{id:`using-stackitem`,children:`Using StackItem`}),`
`,y.jsx(a,{of:f}),`
`,y.jsx(r,{of:f}),`
`,y.jsx(t.h2,{id:`accessibility`,children:`Accessibility`})]})}function v(e={}){let{wrapper:t}={...n(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=s(),t(),i(),h(),c()})))()}b();export{v as default};