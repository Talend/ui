import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,L as n,f as r,r as i,u as a}from"./blocks-D5ODihs1.js";import{t as o}from"./jsx-runtime-x_iW0LEf.js";import{n as s,t as c}from"./Status.block-lLtyrMR6.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _}from"./Affix.stories-Dj1vUeyl.js";function v(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,h5:`h5`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...n(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(a,{of:d}),`
`,b.jsx(c,{id:`formAffix`}),`
`,b.jsxs(t.h1,{id:`affixes-prefix-and-suffix-props`,children:[`Affixes: `,b.jsx(t.code,{children:`prefix`}),` and `,b.jsx(t.code,{children:`suffix`}),` props`]}),`
`,b.jsxs(t.p,{children:[`All the base inputs (`,b.jsx(t.code,{children:`Form.Text`}),`, `,b.jsx(t.code,{children:`Form.Select`}),`, `,b.jsx(t.code,{children:`Form.Email`}),`, `,b.jsx(t.code,{children:`Form.Number`}),` etc...) sport the ability to display affixes.`]}),`
`,b.jsxs(t.p,{children:[`Fill in their `,b.jsx(t.code,{children:`prefix`}),` or `,b.jsx(t.code,{children:`suffix`}),` prop and the deed is done.`]}),`
`,b.jsxs(t.p,{children:[b.jsx(t.code,{children:`Form.Textarea`}),` and "on/off" inputs (`,b.jsx(t.code,{children:`Radio`}),`, `,b.jsx(t.code,{children:`Checkbox`}),` etc...) are not compatible with affixes.`]}),`
`,b.jsx(t.h2,{id:`style`,children:`Style`}),`
`,b.jsx(t.h3,{id:`variations`,children:`Variations`}),`
`,b.jsx(t.h4,{id:`tldr`,children:`TL;DR`}),`
`,b.jsxs(t.p,{children:[`Affixes are either `,b.jsx(t.code,{children:`prefix`}),` or `,b.jsx(t.code,{children:`suffix`}),`. They are one of the following types:`]}),`
`,b.jsx(i,{of:g}),`
`,b.jsxs(t.p,{children:[`Both `,b.jsx(t.code,{children:`prefix`}),` and `,b.jsx(t.code,{children:`affix`}),` accept the same 3 kinds of objects.`]}),`
`,b.jsx(t.h5,{id:`select-affixes`,children:`Select affixes`}),`
`,b.jsx(i,{sourceState:`hidden`,of:p}),`
`,b.jsx(t.h5,{id:`button-affixes`,children:`Button affixes`}),`
`,b.jsx(i,{sourceState:`hidden`,of:_}),`
`,b.jsx(t.h5,{id:`text-affixes`,children:`Text affixes`}),`
`,b.jsx(i,{sourceState:`hidden`,of:h}),`
`,b.jsx(t.h4,{id:`datalist-and-multiple-select`,children:`Datalist and multiple select`}),`
`,b.jsxs(t.p,{children:[b.jsx(t.code,{children:`Form.Datalist`}),` and multiple selects also works with the same ruleset.`]}),`
`,b.jsx(i,{of:l}),`
`,b.jsx(t.h4,{id:`mix-and-match`,children:`Mix and match`}),`
`,b.jsx(t.p,{children:`An input can mix multiple types of affixes indiscriminately.`}),`
`,b.jsx(i,{of:m}),`
`,b.jsx(t.h2,{id:`states`,children:`States`}),`
`,b.jsx(t.p,{children:`Interactive affixes (button and select) have the states related to their type:`}),`
`,b.jsx(t.p,{children:b.jsxs(t.strong,{children:[b.jsx(t.code,{children:`AffixSelect`}),` and `,b.jsx(t.code,{children:`AffixButton`}),` can`]})}),`
`,b.jsxs(t.ul,{children:[`
`,b.jsxs(t.li,{children:[`Have the `,b.jsx(t.code,{children:`hover`}),` state`]}),`
`,b.jsxs(t.li,{children:[`Have the `,b.jsx(t.code,{children:`active`}),` state`]}),`
`,b.jsxs(t.li,{children:[`have the `,b.jsx(t.code,{children:`disabled`}),` state`]}),`
`]}),`
`,b.jsxs(t.p,{children:[`They are not allowed the `,b.jsx(t.code,{children:`read-only`}),` state since a read-only `,b.jsx(t.code,{children:`<select>`}),` is actually a regular `,b.jsx(t.code,{children:`read-only`}),` text input, and a read-only button makes no sense.`]}),`
`,b.jsx(t.h2,{id:`content`,children:`Content`}),`
`,b.jsx(t.p,{children:`Use lower case on prefix and suffix except if it's an interactive element.`}),`
`,b.jsx(t.h2,{id:`interactions`,children:`Interactions`}),`
`,b.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,b.jsx(t.h3,{id:`use-with-rhf`,children:`Use with RHF`}),`
`,b.jsxs(t.p,{children:[`Here's an example using a `,b.jsx(t.code,{children:`select`}),` type affix with React Hooks Form`]}),`
`,b.jsx(i,{of:u}),`
`,b.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,b.jsxs(t.ul,{children:[`
`,b.jsx(t.li,{children:`Text is mandatory, even when hidden as it is parsed by screen-readers.`}),`
`]})]})}function y(e={}){let{wrapper:t}={...n(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=o(),t(),r(),f(),s()})))()}x();export{y as default};