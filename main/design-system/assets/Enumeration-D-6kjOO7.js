import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,L as n,f as r,r as i,u as a}from"./blocks-D5ODihs1.js";import{t as o}from"./jsx-runtime-x_iW0LEf.js";import{n as s,t as c}from"./Status.block-lLtyrMR6.js";import{i as l,n as u,r as d,t as f}from"./Enumeration.stories-D1f_hB5L.js";function p(e){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,...n(),...e.components};return h.jsxs(h.Fragment,{children:[h.jsx(a,{of:d}),`
`,h.jsx(c,{id:`formEnumeration`}),`
`,h.jsx(t.h1,{id:`enumeration`,children:`Enumeration`}),`
`,h.jsx(t.p,{children:`Lazy loading list that allows to create, edit and remove items from it.`}),`
`,h.jsx(t.h2,{id:`variations`,children:`Variations`}),`
`,h.jsx(i,{of:f}),`
`,h.jsx(i,{of:u}),`
`,h.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,h.jsxs(t.p,{children:[`The component is split into two parts, the `,h.jsx(t.em,{children:`header`}),` and the `,h.jsx(t.em,{children:`body`}),`.`]}),`
`,h.jsx(t.h3,{id:`header`,children:`Header`}),`
`,h.jsxs(t.p,{children:[`The header has a `,h.jsx(t.code,{children:`title`}),` and the 3 different actions:`]}),`
`,h.jsxs(t.ol,{children:[`
`,h.jsxs(t.li,{children:[`Create: `,h.jsx(t.code,{children:`onCreate`}),` - optional parameter.`]}),`
`,h.jsxs(t.li,{children:[`Edit: Triggers edit mode on the body part of the component, which allows for items to be selected. When items are selected, a "Remove" button appears, which triggers the `,h.jsx(t.code,{children:`onRemove`}),` callback when clicked.`]}),`
`,h.jsxs(t.li,{children:[`Import: `,h.jsx(t.code,{children:`onImport`}),` - optional parameter. If not passed, the action will not appear.`]}),`
`]}),`
`,h.jsxs(t.p,{children:[`All actions (create, edit and remove) call the `,h.jsx(t.code,{children:`onChange`}),` callback.`]}),`
`,h.jsx(t.p,{children:`The search feature only filters the items already rendered. Since its a lazy loading list, if the items are not rendered they will not be included on the search.`}),`
`,h.jsx(t.h3,{id:`body`,children:`Body`}),`
`,h.jsxs(t.p,{children:[`The part of the component where the lazy loading list is present from the `,h.jsx(t.code,{children:`items`}),` parameter. To load more items, the `,h.jsx(t.code,{children:`loadMoreRows`}),` callback must be passed to the component, with `,h.jsx(t.em,{children:`startIndex`}),` and `,h.jsx(t.em,{children:`stopIndex`}),` parameters.`]}),`
`,h.jsx(t.pre,{children:h.jsx(t.code,{className:`language-tsx`,children:`<Enumeration
	...
	loadMoreRows={({ startIndex, stopIndex }) => {
		...
	}}
/>
`})}),`
`,h.jsx(t.p,{children:`Each item can be editted or removed individually.`})]})}function m(e={}){let{wrapper:t}={...n(),...e.components};return t?h.jsx(t,{...e,children:h.jsx(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=o(),t(),r(),l(),s()})))()}g();export{m as default};