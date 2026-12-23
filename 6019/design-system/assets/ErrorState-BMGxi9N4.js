import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,L as n,f as r,r as i,u as a}from"./blocks-D5ODihs1.js";import{t as o}from"./jsx-runtime-x_iW0LEf.js";import{n as s,t as c}from"./Status.block-lLtyrMR6.js";import{a as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./ErrorState.stories-Dl8f2A_4.js";function g(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(a,{of:d}),`
`,v.jsx(c,{id:`errorState`}),`
`,v.jsx(t.h1,{id:`errorstate`,children:`ErrorState`}),`
`,v.jsx(t.p,{children:`They describe the state where the app fails to complete an action or can't respond or do what the user wants.`}),`
`,v.jsx(t.p,{children:`The scope of the error varies and could be associated with:`}),`
`,v.jsxs(t.ul,{children:[`
`,v.jsx(t.li,{children:`The entire app`}),`
`,v.jsx(t.li,{children:`The entire current screen`}),`
`,v.jsx(t.li,{children:`A specific element on the screen`}),`
`]}),`
`,v.jsx(t.p,{children:`Depending on the scope, the error state may display directly on the screen, in dialogs, or in toasters.`}),`
`,v.jsx(t.h2,{id:`style`,children:`Style`}),`
`,v.jsx(t.h3,{id:`usage`,children:`Usage`}),`
`,v.jsx(t.p,{children:`Use this error state to clearly tell users what went wrong, the underlying cause and how they could fix the problem, take a step back, or move to other pages.`}),`
`,v.jsx(t.p,{children:`This error state includes:`}),`
`,v.jsxs(t.ul,{children:[`
`,v.jsx(t.li,{children:`an icon which supports the error message (except in alert toasters)`}),`
`,v.jsx(t.li,{children:`an informative title to clearly state the problem`}),`
`,v.jsxs(t.li,{children:[`body text to:`,`
`,v.jsxs(t.ul,{children:[`
`,v.jsxs(t.li,{children:[`Say why this happened and give any additional information or context users need to know in order to do the right action. Avoid repeating content from the title`,`
`,v.jsxs(t.ul,{children:[`
`,v.jsx(t.li,{children:`suggest actions users can take`}),`
`,v.jsx(t.li,{children:`give users at least one button (primary CTA) to help them resolve the problem and a secondary outline button, a button with an option to go back and cancel the action. (except in alert toasters)`}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,v.jsx(t.h3,{id:`variations`,children:`Variations`}),`
`,v.jsx(t.p,{children:`Error state visually varies depending on what features are provided through the props to the component.`}),`
`,v.jsx(t.h4,{id:`default-with-a-title-and-a-description`,children:`Default (with a title and a description)`}),`
`,v.jsx(i,{of:h}),`
`,v.jsx(t.h4,{id:`with-a-link-default-features-plus-a-link`,children:`With a link (default features, plus a link)`}),`
`,v.jsx(i,{of:l}),`
`,v.jsxs(t.h4,{id:`with-a-link-built-from-link--props`,children:[`With a link built from `,v.jsx(t.code,{children:`<Link />`}),` props`]}),`
`,v.jsx(i,{of:f}),`
`,v.jsx(t.h4,{id:`with-an-action-default-features-plus-an-action`,children:`With an action (default features, plus an action)`}),`
`,v.jsx(i,{of:p}),`
`,v.jsx(t.h4,{id:`with-an-action-and-a-link-default-features-plus-an-action-and-a-link`,children:`With an action and a link (default features, plus an action and a link)`}),`
`,v.jsx(i,{of:u}),`
`,v.jsx(t.h2,{id:`states`,children:`States`}),`
`,v.jsx(t.p,{children:`N/A`}),`
`,v.jsx(t.h2,{id:`content`,children:`Content:`}),`
`,v.jsx(t.p,{children:`Use error states to help users fix the problem and let the product voice shine through.`}),`
`,v.jsx(t.h3,{id:`title`,children:`Title`}),`
`,v.jsx(t.p,{children:`Template: Couldn't (do something)`}),`
`,v.jsx(t.h3,{id:`body`,children:`Body`}),`
`,v.jsx(t.p,{children:`Template: (cause) + (actions to do)`}),`
`,v.jsx(t.h3,{id:`cta`,children:`CTA`}),`
`,v.jsx(t.p,{children:`CTAs which align with the propositions in the body`}),`
`,v.jsx(t.h3,{id:`example`,children:`Example:`}),`
`,v.jsx(t.p,{children:`Title: Couldn’t rerun the preparation
Body: The below parameters have changed in the last run. Edit them and try again, or define a new run.
CTA: Start over Edit`}),`
`,v.jsx(t.h2,{id:`interactions`,children:`Interactions`}),`
`,v.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,v.jsx(t.p,{children:`N/A`}),`
`,v.jsx(t.h2,{id:`usage-1`,children:`Usage`})]})}function _(e={}){let{wrapper:t}={...n(),...e.components};return t?v.jsx(t,{...e,children:v.jsx(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=o(),t(),r(),s(),m()})))()}y();export{_ as default};