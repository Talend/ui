import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{i as t,r as n}from"./react-DLE7WleK.js";import{t as r}from"./jsx-runtime-L4tNkU3j.js";import{f as i,r as a,u as o}from"./blocks-xrC_G21t.js";import{n as s,t as c}from"./Status.block-BDbQzVkY.js";import{i as l,n as u,r as d,t as f}from"./Enumeration.stories-C_fmvqsB.js";function p(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,...t(),...e.components};return h.jsxs(h.Fragment,{children:[h.jsx(o,{of:d}),`
`,h.jsx(c,{id:`formEnumeration`}),`
`,h.jsx(n.h1,{id:`enumeration`,children:`Enumeration`}),`
`,h.jsx(n.p,{children:`Lazy loading list that allows to create, edit and remove items from it.`}),`
`,h.jsx(n.h2,{id:`variations`,children:`Variations`}),`
`,h.jsx(a,{of:f}),`
`,h.jsx(a,{of:u}),`
`,h.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,h.jsxs(n.p,{children:[`The component is split into two parts, the `,h.jsx(n.em,{children:`header`}),` and the `,h.jsx(n.em,{children:`body`}),`.`]}),`
`,h.jsx(n.h3,{id:`header`,children:`Header`}),`
`,h.jsxs(n.p,{children:[`The header has a `,h.jsx(n.code,{children:`title`}),` and the 3 different actions:`]}),`
`,h.jsxs(n.ol,{children:[`
`,h.jsxs(n.li,{children:[`Create: `,h.jsx(n.code,{children:`onCreate`}),` - optional parameter.`]}),`
`,h.jsxs(n.li,{children:[`Edit: Triggers edit mode on the body part of the component, which allows for items to be selected. When items are selected, a "Remove" button appears, which triggers the `,h.jsx(n.code,{children:`onRemove`}),` callback when clicked.`]}),`
`,h.jsxs(n.li,{children:[`Import: `,h.jsx(n.code,{children:`onImport`}),` - optional parameter. If not passed, the action will not appear.`]}),`
`]}),`
`,h.jsxs(n.p,{children:[`All actions (create, edit and remove) call the `,h.jsx(n.code,{children:`onChange`}),` callback.`]}),`
`,h.jsx(n.p,{children:`The search feature only filters the items already rendered. Since its a lazy loading list, if the items are not rendered they will not be included on the search.`}),`
`,h.jsx(n.h3,{id:`body`,children:`Body`}),`
`,h.jsxs(n.p,{children:[`The part of the component where the lazy loading list is present from the `,h.jsx(n.code,{children:`items`}),` parameter. To load more items, the `,h.jsx(n.code,{children:`loadMoreRows`}),` callback must be passed to the component, with `,h.jsx(n.em,{children:`startIndex`}),` and `,h.jsx(n.em,{children:`stopIndex`}),` parameters.`]}),`
`,h.jsx(n.pre,{children:h.jsx(n.code,{className:`language-tsx`,children:`<Enumeration
	...
	loadMoreRows={({ startIndex, stopIndex }) => {
		...
	}}
/>
`})}),`
`,h.jsx(n.p,{children:`Each item can be editted or removed individually.`})]})}function m(e={}){let{wrapper:n}={...t(),...e.components};return n?h.jsx(n,{...e,children:h.jsx(p,{...e})}):p(e)}var h;function g(){return(g=e((()=>{h=r(),n(),i(),l(),s()})))()}g();export{m as default};