import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{i as t,r as n}from"./react-DLE7WleK.js";import{t as r}from"./jsx-runtime-L4tNkU3j.js";import{f as i,r as a,u as o}from"./blocks-xrC_G21t.js";import{n as s,t as c}from"./Status.block-BDbQzVkY.js";import{a as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./ErrorState.stories-D-uHvPT4.js";function g(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(o,{of:d}),`
`,v.jsx(c,{id:`errorState`}),`
`,v.jsx(n.h1,{id:`errorstate`,children:`ErrorState`}),`
`,v.jsx(n.p,{children:`They describe the state where the app fails to complete an action or can't respond or do what the user wants.`}),`
`,v.jsx(n.p,{children:`The scope of the error varies and could be associated with:`}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsx(n.li,{children:`The entire app`}),`
`,v.jsx(n.li,{children:`The entire current screen`}),`
`,v.jsx(n.li,{children:`A specific element on the screen`}),`
`]}),`
`,v.jsx(n.p,{children:`Depending on the scope, the error state may display directly on the screen, in dialogs, or in toasters.`}),`
`,v.jsx(n.h2,{id:`style`,children:`Style`}),`
`,v.jsx(n.h3,{id:`usage`,children:`Usage`}),`
`,v.jsx(n.p,{children:`Use this error state to clearly tell users what went wrong, the underlying cause and how they could fix the problem, take a step back, or move to other pages.`}),`
`,v.jsx(n.p,{children:`This error state includes:`}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsx(n.li,{children:`an icon which supports the error message (except in alert toasters)`}),`
`,v.jsx(n.li,{children:`an informative title to clearly state the problem`}),`
`,v.jsxs(n.li,{children:[`body text to:`,`
`,v.jsxs(n.ul,{children:[`
`,v.jsxs(n.li,{children:[`Say why this happened and give any additional information or context users need to know in order to do the right action. Avoid repeating content from the title`,`
`,v.jsxs(n.ul,{children:[`
`,v.jsx(n.li,{children:`suggest actions users can take`}),`
`,v.jsx(n.li,{children:`give users at least one button (primary CTA) to help them resolve the problem and a secondary outline button, a button with an option to go back and cancel the action. (except in alert toasters)`}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,v.jsx(n.h3,{id:`variations`,children:`Variations`}),`
`,v.jsx(n.p,{children:`Error state visually varies depending on what features are provided through the props to the component.`}),`
`,v.jsx(n.h4,{id:`default-with-a-title-and-a-description`,children:`Default (with a title and a description)`}),`
`,v.jsx(a,{of:h}),`
`,v.jsx(n.h4,{id:`with-a-link-default-features-plus-a-link`,children:`With a link (default features, plus a link)`}),`
`,v.jsx(a,{of:l}),`
`,v.jsxs(n.h4,{id:`with-a-link-built-from-link--props`,children:[`With a link built from `,v.jsx(n.code,{children:`<Link />`}),` props`]}),`
`,v.jsx(a,{of:f}),`
`,v.jsx(n.h4,{id:`with-an-action-default-features-plus-an-action`,children:`With an action (default features, plus an action)`}),`
`,v.jsx(a,{of:p}),`
`,v.jsx(n.h4,{id:`with-an-action-and-a-link-default-features-plus-an-action-and-a-link`,children:`With an action and a link (default features, plus an action and a link)`}),`
`,v.jsx(a,{of:u}),`
`,v.jsx(n.h2,{id:`states`,children:`States`}),`
`,v.jsx(n.p,{children:`N/A`}),`
`,v.jsx(n.h2,{id:`content`,children:`Content:`}),`
`,v.jsx(n.p,{children:`Use error states to help users fix the problem and let the product voice shine through.`}),`
`,v.jsx(n.h3,{id:`title`,children:`Title`}),`
`,v.jsx(n.p,{children:`Template: Couldn't (do something)`}),`
`,v.jsx(n.h3,{id:`body`,children:`Body`}),`
`,v.jsx(n.p,{children:`Template: (cause) + (actions to do)`}),`
`,v.jsx(n.h3,{id:`cta`,children:`CTA`}),`
`,v.jsx(n.p,{children:`CTAs which align with the propositions in the body`}),`
`,v.jsx(n.h3,{id:`example`,children:`Example:`}),`
`,v.jsx(n.p,{children:`Title: Couldn’t rerun the preparation
Body: The below parameters have changed in the last run. Edit them and try again, or define a new run.
CTA: Start over Edit`}),`
`,v.jsx(n.h2,{id:`interactions`,children:`Interactions`}),`
`,v.jsx(n.h2,{id:`accessibility`,children:`Accessibility`}),`
`,v.jsx(n.p,{children:`N/A`}),`
`,v.jsx(n.h2,{id:`usage-1`,children:`Usage`})]})}function _(e={}){let{wrapper:n}={...t(),...e.components};return n?v.jsx(n,{...e,children:v.jsx(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=r(),n(),i(),s(),m()})))()}y();export{_ as default};