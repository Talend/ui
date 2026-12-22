import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,L as n,a as r,f as i,r as a,u as o}from"./blocks-D5ODihs1.js";import{t as s}from"./jsx-runtime-x_iW0LEf.js";import{i as c,t as l}from"./lib-esm-DE9wMNDi.js";import{n as u,t as d}from"./Status.block-lLtyrMR6.js";import{a as f,c as p,i as m,n as h,o as g,r as _,s as v,t as y}from"./Input.Checkbox.stories-B8L6CzK4.js";function b(e){let t={a:`a`,blockquote:`blockquote`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return c||S(`Use`,!1),c.Do||S(`Use.Do`,!0),c.Dont||S(`Use.Dont`,!0),C.jsxs(C.Fragment,{children:[C.jsx(o,{of:v}),`
`,C.jsx(d,{id:`formFieldInputCheckbox`}),`
`,C.jsx(t.h1,{id:`checkbox`,children:`Checkbox`}),`
`,C.jsx(t.p,{children:`Checkbox should be used for item/option selection and only when more than one item can be selected at the same time.`}),`
`,C.jsx(t.p,{children:`If there is only two options (on/off), consider using a SwitchToggle. If the user should select only one option among many, use Radio inputs instead.`}),`
`,C.jsx(t.h2,{id:`states`,children:`States`}),`
`,C.jsxs(t.p,{children:[`Note on `,C.jsx(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/checkbox#indeterminate_state_checkboxes`,rel:`nofollow`,children:`indeterminate`}),` state. It is a controlled only state.`]}),`
`,C.jsxs(t.blockquote,{children:[`
`,C.jsx(t.p,{children:`This is a state in which it's impossible to say whether the item is toggled on or off. This is set using the HTMLInputElement object's indeterminate property via JavaScript (it cannot be set using an HTML attribute)`}),`
`]}),`
`,C.jsx(t.h3,{id:`default`,children:`Default`}),`
`,C.jsx(a,{of:_}),`
`,C.jsx(t.h3,{id:`disabled`,children:`Disabled`}),`
`,C.jsx(a,{of:m}),`
`,C.jsx(t.h3,{id:`read-only`,children:`Read only`}),`
`,C.jsx(a,{of:f}),`
`,C.jsx(t.h3,{id:`multiple-checkboxes`,children:`Multiple checkboxes`}),`
`,C.jsx(a,{of:g}),`
`,C.jsx(t.h3,{id:`controlled-checkbox`,children:`Controlled checkbox`}),`
`,C.jsx(a,{of:h}),`
`,C.jsx(t.h2,{id:`content`,children:`Content`}),`
`,C.jsx(t.p,{children:`Checkboxes appear as a list in UIs, it's therefore important to make their labels as parallel as possible without twisting the language too much.`}),`
`,C.jsx(t.p,{children:`Aim for parallelism but not at the expense of comprehension.`}),`
`,C.jsxs(c,{children:[C.jsx(c.Do,{children:C.jsxs(`ul`,{children:[C.jsx(`li`,{children:`Use positive and active wording for checkbox labels.`}),C.jsx(`li`,{children:C.jsx(t.p,{children:`Aim for parallel checkbox labels to ease reading flow and help users make the right choices.
For example, use "Search profile, Delete profile, Create profile, Edit profile" and don't
use "Search in profile, Delete profiles, Create a new profile, Edit existing profile".`})}),C.jsx(`li`,{children:`Start each label with capital letter.`})]})}),C.jsx(c.Dont,{children:C.jsxs(`ul`,{children:[C.jsx(`li`,{children:C.jsx(t.p,{children:`Don’t use vague or misleading labels that are difficult to understand by average users.`})}),C.jsx(`li`,{children:`Don’t use punctuations at the end of labels.`})]})})]}),`
`,C.jsx(t.h2,{id:`interactions`,children:`Interactions`}),`
`,C.jsxs(t.ul,{children:[`
`,C.jsx(t.li,{children:`The label must always be clickable to check or uncheck.`}),`
`]}),`
`,C.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,C.jsx(a,{of:y}),`
`,C.jsx(r,{of:y}),`
`,C.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,C.jsxs(t.p,{children:[`Press `,C.jsx(`kbd`,{children:`Tab`}),` to focus on a checkbox.`]}),`
`,C.jsxs(t.p,{children:[`Press `,C.jsx(`kbd`,{children:`Tab`}),` or `,C.jsx(`kbd`,{children:`Shift`}),` + `,C.jsx(`kbd`,{children:`Tab`}),` to navigate between checkboxes.`]}),`
`,C.jsxs(t.p,{children:[`Press `,C.jsx(`kbd`,{children:`Space`}),` to toggle the checkbox between selected and not selected.`]})]})}function x(e={}){let{wrapper:t}={...n(),...e.components};return t?C.jsx(t,{...e,children:C.jsx(b,{...e})}):b(e)}function S(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var C;function w(){return(w=e((()=>{C=s(),t(),i(),l(),p(),u()})))()}w();export{x as default};