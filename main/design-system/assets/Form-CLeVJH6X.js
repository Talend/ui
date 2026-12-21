import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{i as t,r as n}from"./react-DLE7WleK.js";import{t as r}from"./jsx-runtime-L4tNkU3j.js";import{f as i,r as a,u as o}from"./blocks-xrC_G21t.js";import{n as s,t as c}from"./Status.block-BDbQzVkY.js";import{a as l,c as u,i as d,l as f,o as p,r as m,s as h}from"./Form.stories-6hVrbqny.js";function g(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(o,{of:p}),`
`,v.jsx(c,{id:`form`}),`
`,v.jsx(n.h1,{id:`form`,children:`Form`}),`
`,v.jsxs(n.p,{children:[`The `,v.jsx(n.code,{children:`Form`}),` component is a slightly opinionated `,v.jsx(n.code,{children:`<form>`}),` tag with a flex layout and set vertical gap.`]}),`
`,v.jsx(n.h2,{id:`style`,children:`Style`}),`
`,v.jsxs(n.ul,{children:[`
`,v.jsxs(n.li,{children:[`The vertical gap between fields, unless specified otherwise, is `,v.jsx(n.code,{children:`spacing-s`}),`.`]}),`
`,v.jsxs(n.li,{children:[`The horizontal gap between inlined elements in a form is `,v.jsx(n.code,{children:`spacing-m`}),`.`]}),`
`]}),`
`,v.jsx(n.p,{children:v.jsx(n.a,{href:`/docs/design-tokens-measures--docs`,children:`The spacing docs can be found here.`})}),`
`,v.jsx(n.h2,{id:`states`,children:`States`}),`
`,v.jsx(n.h3,{id:`skeleton`,children:`Skeleton`}),`
`,v.jsx(a,{of:l}),`
`,v.jsx(n.h3,{id:`field-states`,children:`Field states`}),`
`,v.jsx(a,{of:m}),`
`,v.jsx(n.h3,{id:`error`,children:`Error`}),`
`,v.jsxs(n.p,{children:[`When an error occurs at a level that is not specific to one field, use `,v.jsx(n.code,{children:`InlineMessage`}),` to give the user feedback:`]}),`
`,v.jsx(a,{of:d}),`
`,v.jsx(n.p,{children:v.jsx(n.a,{href:`/docs/messaging-inlinemessage--docs`,children:`The InlineMessage docs can be found here.`})}),`
`,v.jsx(n.h2,{id:`content`,children:`Content`}),`
`,v.jsx(n.h3,{id:`form-inline-help`,children:`Form inline help`}),`
`,v.jsxs(n.p,{children:[`Consider using an `,v.jsx(n.a,{href:`/?path=/docs/messaging-inlinemessage--docs`,children:`Inline message`}),` when help is needed to fill the form.`]}),`
`,v.jsx(a,{of:h}),`
`,v.jsx(n.h2,{id:`interactions`,children:`Interactions`}),`
`,v.jsx(n.h3,{id:`synchronous-action`,children:`Synchronous action`}),`
`,v.jsx(a,{of:u}),`
`,v.jsx(n.h3,{id:`data-loss-message`,children:`Data loss message`}),`
`,v.jsx(n.p,{children:`When the user clicks on the cancel button or go back to the previous page, provide a confirm dialog.`}),`
`,v.jsxs(n.p,{children:[`You can easily build that dialog with the `,v.jsx(n.a,{href:`/docs/layout-modal--docs`,children:`Modal component.`}),`.`]}),`
`,v.jsx(n.h3,{id:`error-focus`,children:`Error focus`}),`
`,v.jsx(n.p,{children:`In case of error after submission, the focus on the screen should be on the first field errored. If more than one field in error, the focus should be placed on the first one.`}),`
`,v.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,v.jsxs(n.p,{children:[`Choosing between `,v.jsx(n.code,{children:`readonly`}),` and `,v.jsx(n.code,{children:`disabled`}),` states is not really easy!
A readonly element is not editable, but gets sent when the form is submitted.
A disabled element isn't editable and isn't sent on submit.
Another difference is that readonly elements can be focused (and getting focused when "tabbing" through a form) while disabled elements can't.`]}),`
`,v.jsx(n.h2,{id:`accessibility`,children:`Accessibility`}),`
`,v.jsx(n.p,{children:`Non applicable`})]})}function _(e={}){let{wrapper:n}={...t(),...e.components};return n?v.jsx(n,{...e,children:v.jsx(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=r(),n(),i(),s(),f()})))()}y();export{_ as default};