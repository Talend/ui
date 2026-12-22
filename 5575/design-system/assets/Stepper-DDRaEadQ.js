import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{i as t,r as n}from"./react-DLE7WleK.js";import{t as r}from"./jsx-runtime-L4tNkU3j.js";import{a as i,f as a,r as o,u as s}from"./blocks-xrC_G21t.js";import{i as c,t as l}from"./lib-esm-CDPfsiiJ.js";import{t as u,u as d}from"./src-C34gmjWH.js";import{n as f,t as p}from"./Status.block-BDbQzVkY.js";import{a as m,i as h,n as g,o as _,r as v,t as y}from"./Stepper.stories-C2MZ-pUf.js";function b(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,...t(),...e.components};return c||S(`Use`,!1),c.Do||S(`Use.Do`,!0),c.Dont||S(`Use.Dont`,!0),C.jsxs(C.Fragment,{children:[C.jsx(s,{of:v,component:d}),`
`,C.jsx(p,{id:`stepper`}),`
`,C.jsx(n.h1,{id:`stepper`,children:`Stepper`}),`
`,C.jsxs(n.p,{children:[C.jsx(n.code,{children:`Stepper`}),` is used to display the different steps needed to complete an action.`]}),`
`,C.jsx(n.p,{children:`It helps users avoid frustration and successfully complete a primary task.`}),`
`,C.jsx(n.p,{children:`The stepper displays progress through a sequence split into multiple logical and numbered steps.`}),`
`,C.jsx(n.h2,{id:`style`,children:`Style`}),`
`,C.jsx(n.h3,{id:`variations`,children:`Variations`}),`
`,C.jsxs(n.p,{children:[`A Stepper is `,C.jsx(n.strong,{children:`vertical by default`}),` but can be horizontal.`]}),`
`,C.jsx(n.p,{children:C.jsx(n.strong,{children:`Vertical`})}),`
`,C.jsx(n.p,{children:`Consider using a vertical stepper when there are workflows greater than 3 steps.`}),`
`,C.jsx(o,{of:m}),`
`,C.jsx(n.p,{children:C.jsx(n.strong,{children:`Horizontal`})}),`
`,C.jsx(n.p,{children:`Consider using a horizontal stepper when full page components are used (such as Data grid or List)`}),`
`,C.jsx(n.p,{children:`A horizontal stepper should not have more than 3 steps.`}),`
`,C.jsx(o,{of:y}),`
`,C.jsx(n.h2,{id:`states`,children:`States`}),`
`,C.jsx(n.h3,{id:`overflowing-steps`,children:`Overflowing steps`}),`
`,C.jsx(n.p,{children:`The space dedicated to step is limited. No reflow strategy has been put in place, so text overflow is truncated with an ellipsis.`}),`
`,C.jsx(o,{of:g}),`
`,C.jsx(n.h2,{id:`content`,children:`Content`}),`
`,C.jsx(n.p,{children:`Use nouns to create one-word labels for steps. Go for 2-word step labels when necessary.`}),`
`,C.jsx(n.p,{children:`Step labels should describe the purpose of each step and let users know where they are in their setup.`}),`
`,C.jsxs(n.p,{children:[C.jsx(n.strong,{children:`In vertical steppers`}),`, each step describes a section to the right of the stepper. Start the section title with a verb and tell users what to do and why. For example, a step label "Engine" could have a section title "Add the engine on which to process data".
Step sections can also have subtitles, if necessary, to provide users with extra important information—as in complicated steps for example.`]}),`
`,C.jsxs(n.p,{children:[C.jsx(n.strong,{children:`In horizontal steppers`}),`, no sections are used. Once a step is selected, user input shows below. Avoid using long nouns in horizontal steppers`]}),`
`,C.jsxs(c,{children:[C.jsx(c.Do,{children:C.jsxs(`ul`,{children:[C.jsx(`li`,{children:`Keep labels concise: one-word labels as a rule, two words when necessary`}),C.jsx(`li`,{children:`Match step labels to the title of the page they link to`})]})}),C.jsx(c.Dont,{children:C.jsxs(`ul`,{children:[C.jsx(`li`,{children:`Use complex long nouns`}),C.jsx(`li`,{children:`Mix action and noun phrases in steps labels`})]})})]}),`
`,C.jsx(n.h3,{id:`buttons-in-forms-that-use-a-stepper`,children:`Buttons in forms that use a Stepper`}),`
`,C.jsx(n.p,{children:`In case of multi-step form, we should always provide at least 2 buttons:`}),`
`,C.jsxs(n.ol,{children:[`
`,C.jsx(n.li,{children:`Cancel or Back button`}),`
`,C.jsx(n.li,{children:`Continue or Next button`}),`
`]}),`
`,C.jsxs(n.p,{children:[`Use a `,C.jsx(n.strong,{children:`cancel button`}),` for the first step as the user can't step back. Use a `,C.jsx(n.strong,{children:`back button`}),` from the second step to allow the user to step back.`]}),`
`,C.jsx(n.p,{children:`The back button can also be used in addition of the cancel button. In that case, the cancel button is still the first available:`}),`
`,C.jsx(n.h2,{id:`interactions`,children:`Interactions`}),`
`,C.jsx(n.p,{children:C.jsx(n.strong,{children:`Error in the form`})}),`
`,C.jsx(n.p,{children:`In case of an error in the current step, please inform the user by using an inline message on that screen.`}),`
`,C.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,C.jsx(o,{of:h}),`
`,C.jsx(i,{of:h,exclude:[`loading`]}),`
`,C.jsx(n.h2,{id:`accessibility`,children:`Accessibility`}),`
`,C.jsxs(n.p,{children:[`Stepper should follow related `,C.jsx(n.a,{href:`https://www.w3.org/WAI/tutorials/forms/multi-page/`,rel:`nofollow`,children:`WAI guidelines`}),`.`]})]})}function x(e={}){let{wrapper:n}={...t(),...e.components};return n?C.jsx(n,{...e,children:C.jsx(b,{...e})}):b(e)}function S(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var C;function w(){return(w=e((()=>{C=r(),n(),a(),l(),u(),f(),_()})))()}w();export{x as default};