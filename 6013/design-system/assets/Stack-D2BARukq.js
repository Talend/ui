import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{i as t,r as n}from"./react-DLE7WleK.js";import{t as r}from"./jsx-runtime-L4tNkU3j.js";import{a as i,f as a,r as o,u as s}from"./blocks-xrC_G21t.js";import{n as c,t as l}from"./Status.block-BDbQzVkY.js";import{a as u,i as d,n as f,o as p,r as m,s as h,t as g}from"./Stack.stories-rlA4bmd3.js";function _(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...t(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(s,{of:m,title:`Layout/Stack`}),`
`,y.jsx(l,{id:`stack`}),`
`,y.jsx(n.h1,{id:`stack-aka-autolayout`,children:`Stack (aka "Autolayout")`}),`
`,y.jsxs(n.p,{children:[y.jsx(n.code,{children:`StackVertical`}),` and `,y.jsx(n.code,{children:`StackHorizontal`}),` are opinionated layout components. They serve has wrappers for most layout needs that would otherwise require manual CSS.`]}),`
`,y.jsxs(n.p,{children:[y.jsx(n.code,{children:`Stacks`}),` limit margin and padding options to design tokens, rather than allowing arbitrary values.`]}),`
`,y.jsxs(n.p,{children:[`It is built around a `,y.jsx(n.code,{children:`StrackPrimitive`}),` private component for composition.`]}),`
`,y.jsx(n.h2,{id:`style`,children:`Style`}),`
`,y.jsx(n.p,{children:`NA`}),`
`,y.jsx(n.h2,{id:`states`,children:`States`}),`
`,y.jsx(n.p,{children:`NA`}),`
`,y.jsx(n.h2,{id:`interactions`,children:`Interactions`}),`
`,y.jsx(n.p,{children:`NA`}),`
`,y.jsx(n.h2,{id:`content`,children:`Content`}),`
`,y.jsxs(n.p,{children:[y.jsx(n.code,{children:`StackVertical`}),` and `,y.jsx(n.code,{children:`StackHorizontal`}),` accept any children as long as they are valid React children types.`]}),`
`,y.jsxs(n.p,{children:[`If you need to override the positional behavior of a child element, use the `,y.jsx(n.code,{children:`StackItem`}),` component:`]}),`
`,y.jsx(n.pre,{children:y.jsx(n.code,{className:`language-tsx`,children:`<StackVertical gap="XS" as="ul">
	<li>List entry</li>
	<StackItem as="li" align="center" grow>
		List entry 2
	</StackItem>
	<li>List entry 3</li>
</StackVertical>
`})}),`
`,y.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,y.jsx(n.p,{children:`Simply import the appropriate Stack and start composing your layout.`}),`
`,y.jsx(n.pre,{children:y.jsx(n.code,{className:`language-tsx`,children:`import { Button, StackHorizontal } from '../../';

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
`,y.jsx(n.h3,{id:`simple-stackhorizontal`,children:`Simple StackHorizontal`}),`
`,y.jsx(o,{of:d}),`
`,y.jsx(i,{of:d}),`
`,y.jsx(n.h3,{id:`simple-stackhorizontal-with-complex-spacing`,children:`Simple StackHorizontal with complex spacing`}),`
`,y.jsxs(n.p,{children:[`Spacing can also be set as an object `,y.jsx(n.code,{children:`{ x: SizeToken, y: SizeToken }`}),` or `,y.jsx(n.code,{children:`{top: SizeToken, left: SizeToken, right: SizeToken, bottom: SizeToken}`}),` like this:`]}),`
`,y.jsx(o,{of:u}),`
`,y.jsx(i,{of:u}),`
`,y.jsx(n.p,{children:`You do need to set all the values for each of these objects when using them.`}),`
`,y.jsx(n.h3,{id:`simple-stackvertical`,children:`Simple StackVertical`}),`
`,y.jsx(o,{of:p}),`
`,y.jsx(i,{of:p}),`
`,y.jsx(n.h3,{id:`nesting-stacks-to-compose-a-layout`,children:`Nesting Stacks to compose a layout`}),`
`,y.jsx(o,{of:g}),`
`,y.jsx(n.h3,{id:`using-stackitem`,children:`Using StackItem`}),`
`,y.jsx(o,{of:f}),`
`,y.jsx(i,{of:f}),`
`,y.jsx(n.h2,{id:`accessibility`,children:`Accessibility`})]})}function v(e={}){let{wrapper:n}={...t(),...e.components};return n?y.jsx(n,{...e,children:y.jsx(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=r(),n(),a(),h(),c()})))()}b();export{v as default};