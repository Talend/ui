import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{i as t,r as n}from"./react-DLE7WleK.js";import{t as r}from"./jsx-runtime-L4tNkU3j.js";import{a as i,f as a,r as o,u as s}from"./blocks-xrC_G21t.js";import{i as c,t as l}from"./lib-esm-CDPfsiiJ.js";import{t as u}from"./src-C34gmjWH.js";import{n as d,t as f}from"./Status.block-BDbQzVkY.js";import{a as p,i as m,n as h,o as g,r as _,t as v}from"./InlineMessage.stories-CxTSMUTC.js";function y(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,strong:`strong`,...t(),...e.components};return c||x(`Use`,!1),c.Do||x(`Use.Do`,!0),c.Dont||x(`Use.Dont`,!0),S.jsxs(S.Fragment,{children:[S.jsx(s,{of:_}),`
`,S.jsx(f,{id:`inlineMessage`}),`
`,S.jsx(n.h1,{id:`inline-message`,children:`Inline Message`}),`
`,S.jsx(n.p,{children:`Inline Message semantically highlights necessary information to the user in different contexts.`}),`
`,S.jsx(n.p,{children:`It can be additional information related to system status, it can be a required action to complete the current task.`}),`
`,S.jsx(n.h2,{id:`style`,children:`Style`}),`
`,S.jsx(n.h3,{id:`text`,children:`Text`}),`
`,S.jsx(n.p,{children:`The text should adapt to the surrounding layout. Depending on the context, if the text is too long it should automatically wrap to the next line.`}),`
`,S.jsx(n.h3,{id:`variations`,children:`Variations`}),`
`,S.jsx(n.p,{children:S.jsx(n.strong,{children:`Default`})}),`
`,S.jsx(o,{of:h}),`
`,S.jsx(n.p,{children:S.jsx(n.strong,{children:`With background`})}),`
`,S.jsx(o,{of:v}),`
`,S.jsx(n.h2,{id:`interactions`,children:`Interactions`}),`
`,S.jsx(n.p,{children:`Inline messages are non-clickable, except if there is a link. In that case, only the link will be clickable.`}),`
`,S.jsxs(n.p,{children:[`Please refer to the `,S.jsx(n.a,{href:`/docs/clickable-link--docs`,children:`Link guidelines`}),` for more information.`]}),`
`,S.jsx(n.h2,{id:`content`,children:`Content`}),`
`,S.jsx(n.p,{children:`Inline messages interrupt the user to deliver a communication. They can be notifications, alerts, confirmation, inline validation, or error messages.`}),`
`,S.jsx(n.p,{children:`Error messages should tell why there was a problem and what could be done to resolve it where possible. There are several types of error messages including:`}),`
`,S.jsxs(`ul`,{children:[S.jsx(`li`,{children:S.jsx(n.p,{children:`Errors which tell users something serious or less serious has gone wrong. We require the users'
comprehension and maybe their action.`})}),S.jsx(`li`,{children:S.jsx(n.p,{children:`Field-validation errors which display when users enter info in a form field, but it isn’t
formatted correctly.`})}),S.jsx(`li`,{children:S.jsx(n.p,{children:`System errors which display when the entire application is having trouble, like when something
is down or users' data is missing through no fault of their own.`})})]}),`
`,S.jsxs(c,{children:[S.jsx(c.Do,{children:S.jsxs(`ul`,{children:[S.jsx(`li`,{children:`Be clear and conversational.`}),S.jsx(`li`,{children:S.jsx(n.p,{children:`Get right to the point. Be brief but also super literal. Say what exactly happened and what
the user needs to do to fix the error.`})}),S.jsx(`li`,{children:S.jsx(n.p,{children:`Use the correct combination of call-to-action buttons. For example, if you say "Replace the
source file with X?" the options should be Replace / Cancel and not Yes / No / Retry.`})}),S.jsx(`li`,{children:S.jsx(n.p,{children:`Provide appropriate actions where applicable. Actions in error messages guide users about
the next step.`})}),S.jsx(`li`,{children:`Use appropriate language for your audience and keep technical jargon to minimum.`})]})}),S.jsx(c.Dont,{children:S.jsxs(`ul`,{children:[S.jsx(`li`,{children:S.jsx(n.p,{children:`Don’t include extra details about why the error happened—give only the info that users need
to know.`})}),S.jsx(`li`,{children:S.jsx(n.p,{children:`Avoid negative words. For example, say "You need to have enough rights to publish pipelines"
instead of "You don't have enough rights to publish pipelines".`})})]})})]}),`
`,S.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,S.jsxs(n.h3,{id:`with-variant-prop`,children:[`With `,S.jsx(n.code,{children:`variant`}),` prop`]}),`
`,S.jsx(n.p,{children:`If you need a message to change from one semantic type to another, a prop may be better than a standalone component.`}),`
`,S.jsxs(n.p,{children:[S.jsx(n.code,{children:`<InlineMessage />`}),` is here just for that purpose.`]}),`
`,S.jsx(o,{of:m}),`
`,S.jsxs(n.p,{children:[`It behaves like the standalone components but with a `,S.jsx(n.code,{children:`variant`}),` prop.`]}),`
`,S.jsx(i,{of:m}),`
`,S.jsx(n.h3,{id:`with-a-router-link`,children:`With a Router link`}),`
`,S.jsx(n.p,{children:`If the link you need is not external, chances are you're using a routing library.`}),`
`,S.jsx(o,{of:p}),`
`,S.jsx(n.h2,{id:`accessibility`,children:`Accessibility`}),`
`,S.jsxs(n.p,{children:[`Each Inline Message has a role `,S.jsx(n.code,{children:`status`}),` and an aria-live attribute `,S.jsx(n.code,{children:`polite`}),` by default.`]})]})}function b(e={}){let{wrapper:n}={...t(),...e.components};return n?S.jsx(n,{...e,children:S.jsx(y,{...e})}):y(e)}function x(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var S;function C(){return(C=e((()=>{S=r(),n(),a(),l(),g(),u(),d()})))()}C();export{b as default};