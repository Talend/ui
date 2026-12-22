import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{i as t,r as n}from"./react-DLE7WleK.js";import{t as r}from"./jsx-runtime-L4tNkU3j.js";import{a as i,f as a,r as o,u as s}from"./blocks-xrC_G21t.js";import{i as c,t as l}from"./lib-esm-CDPfsiiJ.js";import{n as u,t as d}from"./Status.block-BDbQzVkY.js";import{a as f,c as p,i as m,n as h,o as g,r as _,s as v,t as y}from"./Input.Checkbox.stories-CWmttD_L.js";function b(e){let n={a:`a`,blockquote:`blockquote`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return c||S(`Use`,!1),c.Do||S(`Use.Do`,!0),c.Dont||S(`Use.Dont`,!0),C.jsxs(C.Fragment,{children:[C.jsx(s,{of:v}),`
`,C.jsx(d,{id:`formFieldInputCheckbox`}),`
`,C.jsx(n.h1,{id:`checkbox`,children:`Checkbox`}),`
`,C.jsx(n.p,{children:`Checkbox should be used for item/option selection and only when more than one item can be selected at the same time.`}),`
`,C.jsx(n.p,{children:`If there is only two options (on/off), consider using a SwitchToggle. If the user should select only one option among many, use Radio inputs instead.`}),`
`,C.jsx(n.h2,{id:`states`,children:`States`}),`
`,C.jsxs(n.p,{children:[`Note on `,C.jsx(n.a,{href:`https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/checkbox#indeterminate_state_checkboxes`,rel:`nofollow`,children:`indeterminate`}),` state. It is a controlled only state.`]}),`
`,C.jsxs(n.blockquote,{children:[`
`,C.jsx(n.p,{children:`This is a state in which it's impossible to say whether the item is toggled on or off. This is set using the HTMLInputElement object's indeterminate property via JavaScript (it cannot be set using an HTML attribute)`}),`
`]}),`
`,C.jsx(n.h3,{id:`default`,children:`Default`}),`
`,C.jsx(o,{of:_}),`
`,C.jsx(n.h3,{id:`disabled`,children:`Disabled`}),`
`,C.jsx(o,{of:m}),`
`,C.jsx(n.h3,{id:`read-only`,children:`Read only`}),`
`,C.jsx(o,{of:f}),`
`,C.jsx(n.h3,{id:`multiple-checkboxes`,children:`Multiple checkboxes`}),`
`,C.jsx(o,{of:g}),`
`,C.jsx(n.h3,{id:`controlled-checkbox`,children:`Controlled checkbox`}),`
`,C.jsx(o,{of:h}),`
`,C.jsx(n.h2,{id:`content`,children:`Content`}),`
`,C.jsx(n.p,{children:`Checkboxes appear as a list in UIs, it's therefore important to make their labels as parallel as possible without twisting the language too much.`}),`
`,C.jsx(n.p,{children:`Aim for parallelism but not at the expense of comprehension.`}),`
`,C.jsxs(c,{children:[C.jsx(c.Do,{children:C.jsxs(`ul`,{children:[C.jsx(`li`,{children:`Use positive and active wording for checkbox labels.`}),C.jsx(`li`,{children:C.jsx(n.p,{children:`Aim for parallel checkbox labels to ease reading flow and help users make the right choices.
For example, use "Search profile, Delete profile, Create profile, Edit profile" and don't
use "Search in profile, Delete profiles, Create a new profile, Edit existing profile".`})}),C.jsx(`li`,{children:`Start each label with capital letter.`})]})}),C.jsx(c.Dont,{children:C.jsxs(`ul`,{children:[C.jsx(`li`,{children:C.jsx(n.p,{children:`Don’t use vague or misleading labels that are difficult to understand by average users.`})}),C.jsx(`li`,{children:`Don’t use punctuations at the end of labels.`})]})})]}),`
`,C.jsx(n.h2,{id:`interactions`,children:`Interactions`}),`
`,C.jsxs(n.ul,{children:[`
`,C.jsx(n.li,{children:`The label must always be clickable to check or uncheck.`}),`
`]}),`
`,C.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,C.jsx(o,{of:y}),`
`,C.jsx(i,{of:y}),`
`,C.jsx(n.h2,{id:`accessibility`,children:`Accessibility`}),`
`,C.jsxs(n.p,{children:[`Press `,C.jsx(`kbd`,{children:`Tab`}),` to focus on a checkbox.`]}),`
`,C.jsxs(n.p,{children:[`Press `,C.jsx(`kbd`,{children:`Tab`}),` or `,C.jsx(`kbd`,{children:`Shift`}),` + `,C.jsx(`kbd`,{children:`Tab`}),` to navigate between checkboxes.`]}),`
`,C.jsxs(n.p,{children:[`Press `,C.jsx(`kbd`,{children:`Space`}),` to toggle the checkbox between selected and not selected.`]})]})}function x(e={}){let{wrapper:n}={...t(),...e.components};return n?C.jsx(n,{...e,children:C.jsx(b,{...e})}):b(e)}function S(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var C;function w(){return(w=e((()=>{C=r(),n(),a(),l(),p(),u()})))()}w();export{x as default};