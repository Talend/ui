import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{i as t,r as n}from"./react-DLE7WleK.js";import{t as r}from"./jsx-runtime-L4tNkU3j.js";import{f as i,r as a,u as o}from"./blocks-xrC_G21t.js";import{t as s}from"./src-C34gmjWH.js";import{n as c,t as l}from"./Status.block-BDbQzVkY.js";import{a as u,c as d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./Accordion.stories-DyhHC7O0.js";function b(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return S.jsxs(S.Fragment,{children:[S.jsx(o,{of:m}),`
`,S.jsx(l,{id:`accordion`}),`
`,S.jsx(n.h1,{id:`accordion`,children:`Accordion`}),`
`,S.jsx(n.p,{children:`Accordion is used to display expandable/collapsable cards with a title.`}),`
`,S.jsx(n.h2,{id:`collapsible-panel`,children:`Collapsible panel`}),`
`,S.jsx(a,{of:u}),`
`,S.jsx(n.h2,{id:`collapsible-panel-with-status`,children:`Collapsible panel with status`}),`
`,S.jsx(a,{of:_}),`
`,S.jsx(n.h2,{id:`variations`,children:`Variations`}),`
`,S.jsx(n.p,{children:S.jsx(n.strong,{children:`Disabled`})}),`
`,S.jsxs(n.p,{children:[`A disabled panel will hide its chevron and action, will not be clickable and will display its title in `,S.jsx(n.code,{children:`neutral-text-disabled`}),`.`]}),`
`,S.jsx(a,{of:g}),`
`,S.jsx(n.p,{children:S.jsx(n.strong,{children:`Small size`})}),`
`,S.jsxs(n.p,{children:[`Use the prop `,S.jsx(n.code,{children:`size`}),` to change the height, font size and icon size of the panel header.`]}),`
`,S.jsxs(n.p,{children:[`(currently there is only `,S.jsx(`b`,{children:`M`}),`(default) and `,S.jsx(`b`,{children:`S`}),` supported)`]}),`
`,S.jsx(a,{of:h}),`
`,S.jsx(n.p,{children:S.jsx(n.strong,{children:`With actions`})}),`
`,S.jsxs(n.p,{children:[`The prop `,S.jsx(n.code,{children:`action`}),` takes an object or an array of objects with 3 attributes :`]}),`
`,S.jsxs(n.ul,{children:[`
`,S.jsxs(n.li,{children:[S.jsx(`b`,{children:`icon`}),`: a string containing a talend icon id`]}),`
`,S.jsxs(n.li,{children:[S.jsx(`b`,{children:`title`}),`: the content of the tooltip displayed on mouseOver`]}),`
`,S.jsxs(n.li,{children:[S.jsx(`b`,{children:`callback`}),`: a function called when the action is triggered`]}),`
`]}),`
`,S.jsx(a,{of:d}),`
`,S.jsx(n.p,{children:S.jsx(n.strong,{children:`With metadata`})}),`
`,S.jsxs(n.p,{children:[`The prop `,S.jsx(n.code,{children:`metadata`}),` takes an array of ReactElement or String, and displays them between the panel title and action.`]}),`
`,S.jsx(n.p,{children:`A vertical divider is inserted between each metadata.`}),`
`,S.jsx(n.p,{children:`Using Accordions that way is discouraged.`}),`
`,S.jsx(a,{of:p}),`
`,S.jsx(n.h2,{id:`accordion-wrapper`,children:`Accordion wrapper`}),`
`,S.jsxs(n.p,{children:[`You can wrap a group of panels with an `,S.jsx(`b`,{children:`Accordion`}),` component.`]}),`
`,S.jsx(n.p,{children:`It will control the expand/collapse of each panel so that only one is open at the same time.`}),`
`,S.jsx(a,{of:v}),`
`,S.jsx(n.h2,{id:`group-of-panels`,children:`group of panels`}),`
`,S.jsx(a,{of:f}),`
`,S.jsx(n.h2,{id:`accessibility`,children:`Accessibility`}),`
`,S.jsxs(n.ul,{children:[`
`,S.jsxs(n.li,{children:[`
`,S.jsxs(n.p,{children:[`Press `,S.jsx(`kbd`,{children:`Tabs`}),` to focus on the item controling each panel and/or the action`]}),`
`]}),`
`,S.jsxs(n.li,{children:[`
`,S.jsxs(n.p,{children:[`Press `,S.jsx(`kbd`,{children:`Space`}),` or `,S.jsx(`kbd`,{children:`Enter`}),` to expand/collapse the panel or call the action`]}),`
`]}),`
`]})]})}function x(e={}){let{wrapper:n}={...t(),...e.components};return n?S.jsx(n,{...e,children:S.jsx(b,{...e})}):b(e)}var S;function C(){return(C=e((()=>{S=r(),n(),i(),y(),c(),s()})))()}C();export{x as default};