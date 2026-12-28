import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,L as n,f as r,r as i,u as a}from"./blocks-D5ODihs1.js";import{t as o}from"./jsx-runtime-x_iW0LEf.js";import{n as s,t as c}from"./Status.block-lLtyrMR6.js";import{a as l,c as u,i as d,l as f,o as p,r as m,s as h}from"./Form.stories-DccXCOoF.js";function g(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(a,{of:p}),`
`,v.jsx(c,{id:`form`}),`
`,v.jsx(t.h1,{id:`form`,children:`Form`}),`
`,v.jsxs(t.p,{children:[`The `,v.jsx(t.code,{children:`Form`}),` component is a slightly opinionated `,v.jsx(t.code,{children:`<form>`}),` tag with a flex layout and set vertical gap.`]}),`
`,v.jsx(t.h2,{id:`style`,children:`Style`}),`
`,v.jsxs(t.ul,{children:[`
`,v.jsxs(t.li,{children:[`The vertical gap between fields, unless specified otherwise, is `,v.jsx(t.code,{children:`spacing-s`}),`.`]}),`
`,v.jsxs(t.li,{children:[`The horizontal gap between inlined elements in a form is `,v.jsx(t.code,{children:`spacing-m`}),`.`]}),`
`]}),`
`,v.jsx(t.p,{children:v.jsx(t.a,{href:`/docs/design-tokens-measures--docs`,children:`The spacing docs can be found here.`})}),`
`,v.jsx(t.h2,{id:`states`,children:`States`}),`
`,v.jsx(t.h3,{id:`skeleton`,children:`Skeleton`}),`
`,v.jsx(i,{of:l}),`
`,v.jsx(t.h3,{id:`field-states`,children:`Field states`}),`
`,v.jsx(i,{of:m}),`
`,v.jsx(t.h3,{id:`error`,children:`Error`}),`
`,v.jsxs(t.p,{children:[`When an error occurs at a level that is not specific to one field, use `,v.jsx(t.code,{children:`InlineMessage`}),` to give the user feedback:`]}),`
`,v.jsx(i,{of:d}),`
`,v.jsx(t.p,{children:v.jsx(t.a,{href:`/docs/messaging-inlinemessage--docs`,children:`The InlineMessage docs can be found here.`})}),`
`,v.jsx(t.h2,{id:`content`,children:`Content`}),`
`,v.jsx(t.h3,{id:`form-inline-help`,children:`Form inline help`}),`
`,v.jsxs(t.p,{children:[`Consider using an `,v.jsx(t.a,{href:`/?path=/docs/messaging-inlinemessage--docs`,children:`Inline message`}),` when help is needed to fill the form.`]}),`
`,v.jsx(i,{of:h}),`
`,v.jsx(t.h2,{id:`interactions`,children:`Interactions`}),`
`,v.jsx(t.h3,{id:`synchronous-action`,children:`Synchronous action`}),`
`,v.jsx(i,{of:u}),`
`,v.jsx(t.h3,{id:`data-loss-message`,children:`Data loss message`}),`
`,v.jsx(t.p,{children:`When the user clicks on the cancel button or go back to the previous page, provide a confirm dialog.`}),`
`,v.jsxs(t.p,{children:[`You can easily build that dialog with the `,v.jsx(t.a,{href:`/docs/layout-modal--docs`,children:`Modal component.`}),`.`]}),`
`,v.jsx(t.h3,{id:`error-focus`,children:`Error focus`}),`
`,v.jsx(t.p,{children:`In case of error after submission, the focus on the screen should be on the first field errored. If more than one field in error, the focus should be placed on the first one.`}),`
`,v.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,v.jsxs(t.p,{children:[`Choosing between `,v.jsx(t.code,{children:`readonly`}),` and `,v.jsx(t.code,{children:`disabled`}),` states is not really easy!
A readonly element is not editable, but gets sent when the form is submitted.
A disabled element isn't editable and isn't sent on submit.
Another difference is that readonly elements can be focused (and getting focused when "tabbing" through a form) while disabled elements can't.`]}),`
`,v.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,v.jsx(t.p,{children:`Non applicable`})]})}function _(e={}){let{wrapper:t}={...n(),...e.components};return t?v.jsx(t,{...e,children:v.jsx(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=o(),t(),r(),s(),f()})))()}y();export{_ as default};