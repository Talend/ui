import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,L as n,f as r,r as i,u as a}from"./blocks-D5ODihs1.js";import{t as o}from"./jsx-runtime-x_iW0LEf.js";import{t as s}from"./src-D2BpvhtI.js";import{n as c,t as l}from"./Status.block-lLtyrMR6.js";import{a as u,c as d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./Accordion.stories-C78B8_cy.js";function b(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return S.jsxs(S.Fragment,{children:[S.jsx(a,{of:m}),`
`,S.jsx(l,{id:`accordion`}),`
`,S.jsx(t.h1,{id:`accordion`,children:`Accordion`}),`
`,S.jsx(t.p,{children:`Accordion is used to display expandable/collapsable cards with a title.`}),`
`,S.jsx(t.h2,{id:`collapsible-panel`,children:`Collapsible panel`}),`
`,S.jsx(i,{of:u}),`
`,S.jsx(t.h2,{id:`collapsible-panel-with-status`,children:`Collapsible panel with status`}),`
`,S.jsx(i,{of:_}),`
`,S.jsx(t.h2,{id:`variations`,children:`Variations`}),`
`,S.jsx(t.p,{children:S.jsx(t.strong,{children:`Disabled`})}),`
`,S.jsxs(t.p,{children:[`A disabled panel will hide its chevron and action, will not be clickable and will display its title in `,S.jsx(t.code,{children:`neutral-text-disabled`}),`.`]}),`
`,S.jsx(i,{of:g}),`
`,S.jsx(t.p,{children:S.jsx(t.strong,{children:`Small size`})}),`
`,S.jsxs(t.p,{children:[`Use the prop `,S.jsx(t.code,{children:`size`}),` to change the height, font size and icon size of the panel header.`]}),`
`,S.jsxs(t.p,{children:[`(currently there is only `,S.jsx(`b`,{children:`M`}),`(default) and `,S.jsx(`b`,{children:`S`}),` supported)`]}),`
`,S.jsx(i,{of:h}),`
`,S.jsx(t.p,{children:S.jsx(t.strong,{children:`With actions`})}),`
`,S.jsxs(t.p,{children:[`The prop `,S.jsx(t.code,{children:`action`}),` takes an object or an array of objects with 3 attributes :`]}),`
`,S.jsxs(t.ul,{children:[`
`,S.jsxs(t.li,{children:[S.jsx(`b`,{children:`icon`}),`: a string containing a talend icon id`]}),`
`,S.jsxs(t.li,{children:[S.jsx(`b`,{children:`title`}),`: the content of the tooltip displayed on mouseOver`]}),`
`,S.jsxs(t.li,{children:[S.jsx(`b`,{children:`callback`}),`: a function called when the action is triggered`]}),`
`]}),`
`,S.jsx(i,{of:d}),`
`,S.jsx(t.p,{children:S.jsx(t.strong,{children:`With metadata`})}),`
`,S.jsxs(t.p,{children:[`The prop `,S.jsx(t.code,{children:`metadata`}),` takes an array of ReactElement or String, and displays them between the panel title and action.`]}),`
`,S.jsx(t.p,{children:`A vertical divider is inserted between each metadata.`}),`
`,S.jsx(t.p,{children:`Using Accordions that way is discouraged.`}),`
`,S.jsx(i,{of:p}),`
`,S.jsx(t.h2,{id:`accordion-wrapper`,children:`Accordion wrapper`}),`
`,S.jsxs(t.p,{children:[`You can wrap a group of panels with an `,S.jsx(`b`,{children:`Accordion`}),` component.`]}),`
`,S.jsx(t.p,{children:`It will control the expand/collapse of each panel so that only one is open at the same time.`}),`
`,S.jsx(i,{of:v}),`
`,S.jsx(t.h2,{id:`group-of-panels`,children:`group of panels`}),`
`,S.jsx(i,{of:f}),`
`,S.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,S.jsxs(t.ul,{children:[`
`,S.jsxs(t.li,{children:[`
`,S.jsxs(t.p,{children:[`Press `,S.jsx(`kbd`,{children:`Tabs`}),` to focus on the item controling each panel and/or the action`]}),`
`]}),`
`,S.jsxs(t.li,{children:[`
`,S.jsxs(t.p,{children:[`Press `,S.jsx(`kbd`,{children:`Space`}),` or `,S.jsx(`kbd`,{children:`Enter`}),` to expand/collapse the panel or call the action`]}),`
`]}),`
`]})]})}function x(e={}){let{wrapper:t}={...n(),...e.components};return t?S.jsx(t,{...e,children:S.jsx(b,{...e})}):b(e)}var S;function C(){return(C=e((()=>{S=o(),t(),r(),y(),c(),s()})))()}C();export{x as default};