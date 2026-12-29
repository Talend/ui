import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,L as n,a as r,f as i,r as a,u as o}from"./blocks-D5ODihs1.js";import{t as s}from"./jsx-runtime-x_iW0LEf.js";import{i as c,t as l}from"./lib-esm-DE9wMNDi.js";import{n as u,t as d}from"./Status.block-lLtyrMR6.js";import{a as f,c as p,i as m,n as h,o as g,r as _,s as v,t as y}from"./Message.stories-dPpCgSz0.js";function b(e){let t={h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return c||S(`Use`,!1),c.Do||S(`Use.Do`,!0),c.Dont||S(`Use.Dont`,!0),C.jsxs(C.Fragment,{children:[C.jsx(o,{of:g}),`
`,C.jsx(d,{id:`message`}),`
`,C.jsx(t.h1,{id:`message`,children:`Message`}),`
`,C.jsx(t.p,{children:`Message is a component that displays some information to the user and provide actions to interact with it.`}),`
`,C.jsx(t.h2,{id:`style`,children:`Style`}),`
`,C.jsx(t.h3,{id:`text`,children:`Text`}),`
`,C.jsx(t.p,{children:`The text should adapt to the surrounding layout. Depending on the context, if the text is too long it should automatically wrap to the next line.
It's still advise to keep the text short and concise.`}),`
`,C.jsx(t.h3,{id:`variations`,children:`Variations`}),`
`,C.jsx(t.p,{children:C.jsx(t.strong,{children:`Default`})}),`
`,C.jsx(a,{of:h}),`
`,C.jsx(t.p,{children:C.jsx(t.strong,{children:`With optional props`})}),`
`,C.jsx(a,{of:v}),`
`,C.jsx(t.h2,{id:`interactions`,children:`Interactions`}),`
`,C.jsx(t.p,{children:`The message can have :`}),`
`,C.jsxs(t.ul,{children:[`
`,C.jsx(t.li,{children:`A link to go to the documentation or a specific page`}),`
`,C.jsx(t.li,{children:`A button linked to the message to allow the user to go further in the message resolution`}),`
`]}),`
`,C.jsx(t.h2,{id:`content`,children:`Content`}),`
`,C.jsx(t.p,{children:`Title:`}),`
`,C.jsxs(`ul`,{children:[C.jsx(`li`,{children:`The title should contains 2 to 3 word maximum`}),C.jsx(`li`,{children:C.jsx(t.p,{children:`Ideally it should stay in 1 line. Users must be able to zoom in a lot on the text size without
losing content, so the title should be able to reflow nearly at will.`})}),C.jsx(`li`,{children:`Title is a short description of the content (error, warning, info …)`})]}),`
`,C.jsx(t.p,{children:`Text:`}),`
`,C.jsxs(`ul`,{children:[C.jsx(`li`,{children:`The content should be display on maximum 5 lines`}),C.jsx(`li`,{children:C.jsx(t.p,{children:`Content is a short description of the event which have occured on the page (error, warning, info
…)`})}),C.jsx(`li`,{children:`It should explain briefly the type of error/info etc. contained in the collection`})]}),`
`,C.jsx(t.p,{children:`Main action :`}),`
`,C.jsxs(`ul`,{children:[C.jsx(`li`,{children:`Main action possible could be "see/select"`}),C.jsx(`li`,{children:`Main action can also be "delete/dismiss/apply" relying on the context`})]}),`
`,C.jsxs(c,{children:[C.jsx(c.Do,{children:C.jsxs(`ul`,{children:[C.jsx(`li`,{children:`Titles should be kept short, but to be accessible we understand they can reflow.`}),C.jsx(`li`,{children:`Description text should also be kept short, but should also reflow at will.`}),C.jsx(`li`,{children:`Only one dock link per message.`}),C.jsx(`li`,{children:`Only one main action per message.`})]})}),C.jsx(c.Dont,{children:C.jsx(`ul`,{children:C.jsx(`li`,{children:C.jsx(t.p,{children:`Avoid negative words. For example, say "You need to have enough rights to publish pipelines"
instead of "You don't have enough rights to publish pipelines".`})})})})]}),`
`,C.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,C.jsx(a,{of:f}),`
`,C.jsx(r,{of:f}),`
`,C.jsx(t.h1,{id:`message-collection`,children:`Message Collection`}),`
`,C.jsx(t.p,{children:`MessageCollection is used for multiple messages about the same purpose`}),`
`,C.jsx(t.h3,{id:`variations-1`,children:`Variations`}),`
`,C.jsx(t.p,{children:C.jsx(t.strong,{children:`Default`})}),`
`,C.jsx(a,{of:y}),`
`,C.jsx(t.p,{children:C.jsx(t.strong,{children:`With optional props`})}),`
`,C.jsx(a,{of:m}),`
`,C.jsx(t.h2,{id:`interactions-1`,children:`Interactions`}),`
`,C.jsx(t.p,{children:`The message can have :`}),`
`,C.jsxs(t.ul,{children:[`
`,C.jsx(t.li,{children:`A dropdown button to access more actions`}),`
`]}),`
`,C.jsx(t.h2,{id:`content-1`,children:`Content`}),`
`,C.jsx(t.p,{children:`Title:`}),`
`,C.jsxs(`ul`,{children:[C.jsx(`li`,{children:`The title should contains 2 to 3 words maximum`}),C.jsx(`li`,{children:C.jsx(t.p,{children:`Ideally it should stay in 1 line. Users must be able to zoom in a lot on the text size without
losing content, so the title should be able to reflow nearly at will.`})}),C.jsx(`li`,{children:`Title is a short description of the content (error, warning, info …)`})]}),`
`,C.jsx(t.p,{children:`Text:`}),`
`,C.jsxs(`ul`,{children:[C.jsx(`li`,{children:`The content should be display on maximum 5 lines`}),C.jsx(`li`,{children:C.jsx(t.p,{children:`Content is a short description of the event which have occured on the page (error, warning, info
…)`})}),C.jsx(`li`,{children:`It should explain briefly the type of error/info etc. contains in the collection`})]}),`
`,C.jsx(t.p,{children:`Action :`}),`
`,C.jsxs(`ul`,{children:[C.jsx(`li`,{children:`Main action possible could be "See all" or "Select all"`}),C.jsx(`li`,{children:`Other actions can be delete/dismiss/select all/see all`})]}),`
`,C.jsxs(c,{children:[C.jsx(c.Do,{children:C.jsxs(`ul`,{children:[C.jsx(`li`,{children:`Titles should be kept short, but to be accessible we understand they can reflow.`}),C.jsx(`li`,{children:`Description text should also be kept short, but should also reflow at will.`}),C.jsx(`li`,{children:`A main action is required per message collection.`})]})}),C.jsx(c.Dont,{children:C.jsxs(`ul`,{children:[C.jsx(`li`,{children:C.jsx(t.p,{children:`Avoid negative words. For example, say "You need to have enough rights to publish pipelines"
instead of "You don't have enough rights to publish pipelines".`})}),C.jsx(`li`,{children:`A link to the documentation cannot be provided on this component`})]})})]}),`
`,C.jsx(t.h2,{id:`usage-1`,children:`Usage`}),`
`,C.jsx(a,{of:_}),`
`,C.jsx(r,{of:_}),`
`,C.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,C.jsxs(t.ul,{children:[`
`,C.jsxs(t.li,{children:[`Press `,C.jsx(`kbd`,{children:`Tab`}),` to focus on the the different elements`]}),`
`]})]})}function x(e={}){let{wrapper:t}={...n(),...e.components};return t?C.jsx(t,{...e,children:C.jsx(b,{...e})}):b(e)}function S(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var C;function w(){return(w=e((()=>{C=s(),t(),i(),l(),p(),u()})))()}w();export{x as default};