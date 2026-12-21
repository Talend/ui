import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{i as t,r as n}from"./react-DLE7WleK.js";import{t as r}from"./jsx-runtime-L4tNkU3j.js";import{f as i,r as a,u as o}from"./blocks-xrC_G21t.js";import{n as s,t as c}from"./Status.block-BDbQzVkY.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _}from"./Affix.stories-DrmyM9qa.js";function v(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,h5:`h5`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(o,{of:d}),`
`,b.jsx(c,{id:`formAffix`}),`
`,b.jsxs(n.h1,{id:`affixes-prefix-and-suffix-props`,children:[`Affixes: `,b.jsx(n.code,{children:`prefix`}),` and `,b.jsx(n.code,{children:`suffix`}),` props`]}),`
`,b.jsxs(n.p,{children:[`All the base inputs (`,b.jsx(n.code,{children:`Form.Text`}),`, `,b.jsx(n.code,{children:`Form.Select`}),`, `,b.jsx(n.code,{children:`Form.Email`}),`, `,b.jsx(n.code,{children:`Form.Number`}),` etc...) sport the ability to display affixes.`]}),`
`,b.jsxs(n.p,{children:[`Fill in their `,b.jsx(n.code,{children:`prefix`}),` or `,b.jsx(n.code,{children:`suffix`}),` prop and the deed is done.`]}),`
`,b.jsxs(n.p,{children:[b.jsx(n.code,{children:`Form.Textarea`}),` and "on/off" inputs (`,b.jsx(n.code,{children:`Radio`}),`, `,b.jsx(n.code,{children:`Checkbox`}),` etc...) are not compatible with affixes.`]}),`
`,b.jsx(n.h2,{id:`style`,children:`Style`}),`
`,b.jsx(n.h3,{id:`variations`,children:`Variations`}),`
`,b.jsx(n.h4,{id:`tldr`,children:`TL;DR`}),`
`,b.jsxs(n.p,{children:[`Affixes are either `,b.jsx(n.code,{children:`prefix`}),` or `,b.jsx(n.code,{children:`suffix`}),`. They are one of the following types:`]}),`
`,b.jsx(a,{of:g}),`
`,b.jsxs(n.p,{children:[`Both `,b.jsx(n.code,{children:`prefix`}),` and `,b.jsx(n.code,{children:`affix`}),` accept the same 3 kinds of objects.`]}),`
`,b.jsx(n.h5,{id:`select-affixes`,children:`Select affixes`}),`
`,b.jsx(a,{sourceState:`hidden`,of:p}),`
`,b.jsx(n.h5,{id:`button-affixes`,children:`Button affixes`}),`
`,b.jsx(a,{sourceState:`hidden`,of:_}),`
`,b.jsx(n.h5,{id:`text-affixes`,children:`Text affixes`}),`
`,b.jsx(a,{sourceState:`hidden`,of:h}),`
`,b.jsx(n.h4,{id:`datalist-and-multiple-select`,children:`Datalist and multiple select`}),`
`,b.jsxs(n.p,{children:[b.jsx(n.code,{children:`Form.Datalist`}),` and multiple selects also works with the same ruleset.`]}),`
`,b.jsx(a,{of:l}),`
`,b.jsx(n.h4,{id:`mix-and-match`,children:`Mix and match`}),`
`,b.jsx(n.p,{children:`An input can mix multiple types of affixes indiscriminately.`}),`
`,b.jsx(a,{of:m}),`
`,b.jsx(n.h2,{id:`states`,children:`States`}),`
`,b.jsx(n.p,{children:`Interactive affixes (button and select) have the states related to their type:`}),`
`,b.jsx(n.p,{children:b.jsxs(n.strong,{children:[b.jsx(n.code,{children:`AffixSelect`}),` and `,b.jsx(n.code,{children:`AffixButton`}),` can`]})}),`
`,b.jsxs(n.ul,{children:[`
`,b.jsxs(n.li,{children:[`Have the `,b.jsx(n.code,{children:`hover`}),` state`]}),`
`,b.jsxs(n.li,{children:[`Have the `,b.jsx(n.code,{children:`active`}),` state`]}),`
`,b.jsxs(n.li,{children:[`have the `,b.jsx(n.code,{children:`disabled`}),` state`]}),`
`]}),`
`,b.jsxs(n.p,{children:[`They are not allowed the `,b.jsx(n.code,{children:`read-only`}),` state since a read-only `,b.jsx(n.code,{children:`<select>`}),` is actually a regular `,b.jsx(n.code,{children:`read-only`}),` text input, and a read-only button makes no sense.`]}),`
`,b.jsx(n.h2,{id:`content`,children:`Content`}),`
`,b.jsx(n.p,{children:`Use lower case on prefix and suffix except if it's an interactive element.`}),`
`,b.jsx(n.h2,{id:`interactions`,children:`Interactions`}),`
`,b.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,b.jsx(n.h3,{id:`use-with-rhf`,children:`Use with RHF`}),`
`,b.jsxs(n.p,{children:[`Here's an example using a `,b.jsx(n.code,{children:`select`}),` type affix with React Hooks Form`]}),`
`,b.jsx(a,{of:u}),`
`,b.jsx(n.h2,{id:`accessibility`,children:`Accessibility`}),`
`,b.jsxs(n.ul,{children:[`
`,b.jsx(n.li,{children:`Text is mandatory, even when hidden as it is parsed by screen-readers.`}),`
`]})]})}function y(e={}){let{wrapper:n}={...t(),...e.components};return n?b.jsx(n,{...e,children:b.jsx(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=r(),n(),i(),f(),s()})))()}x();export{y as default};