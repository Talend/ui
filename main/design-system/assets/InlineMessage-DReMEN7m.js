import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,L as n,a as r,f as i,r as a,u as o}from"./blocks-D5ODihs1.js";import{t as s}from"./jsx-runtime-x_iW0LEf.js";import{i as c,t as l}from"./lib-esm-DE9wMNDi.js";import{t as u}from"./src-D2BpvhtI.js";import{n as d,t as f}from"./Status.block-lLtyrMR6.js";import{a as p,i as m,n as h,o as g,r as _,t as v}from"./InlineMessage.stories-DL78vN6u.js";function y(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,strong:`strong`,...n(),...e.components};return c||x(`Use`,!1),c.Do||x(`Use.Do`,!0),c.Dont||x(`Use.Dont`,!0),S.jsxs(S.Fragment,{children:[S.jsx(o,{of:_}),`
`,S.jsx(f,{id:`inlineMessage`}),`
`,S.jsx(t.h1,{id:`inline-message`,children:`Inline Message`}),`
`,S.jsx(t.p,{children:`Inline Message semantically highlights necessary information to the user in different contexts.`}),`
`,S.jsx(t.p,{children:`It can be additional information related to system status, it can be a required action to complete the current task.`}),`
`,S.jsx(t.h2,{id:`style`,children:`Style`}),`
`,S.jsx(t.h3,{id:`text`,children:`Text`}),`
`,S.jsx(t.p,{children:`The text should adapt to the surrounding layout. Depending on the context, if the text is too long it should automatically wrap to the next line.`}),`
`,S.jsx(t.h3,{id:`variations`,children:`Variations`}),`
`,S.jsx(t.p,{children:S.jsx(t.strong,{children:`Default`})}),`
`,S.jsx(a,{of:h}),`
`,S.jsx(t.p,{children:S.jsx(t.strong,{children:`With background`})}),`
`,S.jsx(a,{of:v}),`
`,S.jsx(t.h2,{id:`interactions`,children:`Interactions`}),`
`,S.jsx(t.p,{children:`Inline messages are non-clickable, except if there is a link. In that case, only the link will be clickable.`}),`
`,S.jsxs(t.p,{children:[`Please refer to the `,S.jsx(t.a,{href:`/docs/clickable-link--docs`,children:`Link guidelines`}),` for more information.`]}),`
`,S.jsx(t.h2,{id:`content`,children:`Content`}),`
`,S.jsx(t.p,{children:`Inline messages interrupt the user to deliver a communication. They can be notifications, alerts, confirmation, inline validation, or error messages.`}),`
`,S.jsx(t.p,{children:`Error messages should tell why there was a problem and what could be done to resolve it where possible. There are several types of error messages including:`}),`
`,S.jsxs(`ul`,{children:[S.jsx(`li`,{children:S.jsx(t.p,{children:`Errors which tell users something serious or less serious has gone wrong. We require the users'
comprehension and maybe their action.`})}),S.jsx(`li`,{children:S.jsx(t.p,{children:`Field-validation errors which display when users enter info in a form field, but it isn’t
formatted correctly.`})}),S.jsx(`li`,{children:S.jsx(t.p,{children:`System errors which display when the entire application is having trouble, like when something
is down or users' data is missing through no fault of their own.`})})]}),`
`,S.jsxs(c,{children:[S.jsx(c.Do,{children:S.jsxs(`ul`,{children:[S.jsx(`li`,{children:`Be clear and conversational.`}),S.jsx(`li`,{children:S.jsx(t.p,{children:`Get right to the point. Be brief but also super literal. Say what exactly happened and what
the user needs to do to fix the error.`})}),S.jsx(`li`,{children:S.jsx(t.p,{children:`Use the correct combination of call-to-action buttons. For example, if you say "Replace the
source file with X?" the options should be Replace / Cancel and not Yes / No / Retry.`})}),S.jsx(`li`,{children:S.jsx(t.p,{children:`Provide appropriate actions where applicable. Actions in error messages guide users about
the next step.`})}),S.jsx(`li`,{children:`Use appropriate language for your audience and keep technical jargon to minimum.`})]})}),S.jsx(c.Dont,{children:S.jsxs(`ul`,{children:[S.jsx(`li`,{children:S.jsx(t.p,{children:`Don’t include extra details about why the error happened—give only the info that users need
to know.`})}),S.jsx(`li`,{children:S.jsx(t.p,{children:`Avoid negative words. For example, say "You need to have enough rights to publish pipelines"
instead of "You don't have enough rights to publish pipelines".`})})]})})]}),`
`,S.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,S.jsxs(t.h3,{id:`with-variant-prop`,children:[`With `,S.jsx(t.code,{children:`variant`}),` prop`]}),`
`,S.jsx(t.p,{children:`If you need a message to change from one semantic type to another, a prop may be better than a standalone component.`}),`
`,S.jsxs(t.p,{children:[S.jsx(t.code,{children:`<InlineMessage />`}),` is here just for that purpose.`]}),`
`,S.jsx(a,{of:m}),`
`,S.jsxs(t.p,{children:[`It behaves like the standalone components but with a `,S.jsx(t.code,{children:`variant`}),` prop.`]}),`
`,S.jsx(r,{of:m}),`
`,S.jsx(t.h3,{id:`with-a-router-link`,children:`With a Router link`}),`
`,S.jsx(t.p,{children:`If the link you need is not external, chances are you're using a routing library.`}),`
`,S.jsx(a,{of:p}),`
`,S.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,S.jsxs(t.p,{children:[`Each Inline Message has a role `,S.jsx(t.code,{children:`status`}),` and an aria-live attribute `,S.jsx(t.code,{children:`polite`}),` by default.`]})]})}function b(e={}){let{wrapper:t}={...n(),...e.components};return t?S.jsx(t,{...e,children:S.jsx(y,{...e})}):y(e)}function x(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var S;function C(){return(C=e((()=>{S=s(),t(),i(),l(),g(),u(),d()})))()}C();export{b as default};