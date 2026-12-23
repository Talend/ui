import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,L as n,f as r,r as i,u as a}from"./blocks-D5ODihs1.js";import{t as o}from"./jsx-runtime-x_iW0LEf.js";import{n as s,t as c}from"./Status.block-lLtyrMR6.js";import{a as l,i as u,n as d,o as f,r as p,t as m}from"./Breadcrumbs.stories-CrTvpm9p.js";function h(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return _.jsxs(_.Fragment,{children:[_.jsx(a,{of:p}),`
`,_.jsx(c,{id:`breadcrumbs`}),`
`,_.jsx(t.h1,{id:`breadcrumbs`,children:`Breadcrumbs`}),`
`,_.jsx(t.p,{children:`Breadcrumbs are navigation elements providing comprehensive context to users.`}),`
`,_.jsx(t.p,{children:`It helps them locate the current page within a larger workflow.`}),`
`,_.jsx(t.h2,{id:`style`,children:`Style`}),`
`,_.jsx(i,{of:d}),`
`,_.jsx(t.h3,{id:`variations`,children:`Variations`}),`
`,_.jsx(t.p,{children:`Breadcrumbs cannot display more than 4 items without collapsing the "crumbs" somewhat. Here's how it behaves above 4 links.`}),`
`,_.jsx(i,{height:`15rem`,story:m}),`
`,_.jsx(t.h2,{id:`states`,children:`States`}),`
`,_.jsx(t.h3,{id:`overflow`,children:`Overflow`}),`
`,_.jsxs(t.p,{children:[`The individual items of a `,_.jsx(t.code,{children:`Breadcrumbs`}),` component have a max-width of 320px.`]}),`
`,_.jsx(t.p,{children:`If they do not have enough space to spread that wide, the text-overflow sets in as needed:`}),`
`,_.jsx(i,{of:u}),`
`,_.jsx(t.h2,{id:`interactions`,children:`Interactions`}),`
`,_.jsx(t.h2,{id:`content`,children:`Content`}),`
`,_.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,_.jsx(t.h3,{id:`with-router-links`,children:`With Router Links`}),`
`,_.jsxs(t.p,{children:[_.jsx(t.code,{children:`Breadcrumb`}),` uses `,_.jsx(t.code,{children:`Link`}),` components in the background. You can use a subset of `,_.jsx(t.code,{children:`Link`}),`'s props, including `,_.jsx(t.code,{children:`as`}),`.`]}),`
`,_.jsx(t.p,{children:`This enables third-party router links to be used in a breadcrumb.`}),`
`,_.jsx(i,{of:l}),`
`,_.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,_.jsx(t.p,{children:`Breadcrumbs have:`}),`
`,_.jsxs(t.ul,{children:[`
`,_.jsxs(t.li,{children:[_.jsx(t.code,{children:`aria-label="breadcrumb"`}),` on their outer `,_.jsx(t.code,{children:`nav`}),` DOM element`]}),`
`,_.jsxs(t.li,{children:[_.jsx(t.code,{children:`aria-current="page"`}),` on the last link it shows`]}),`
`,_.jsxs(t.li,{children:[`The button triggering the dropdown for collapsed links has screen-ready specific text: `,_.jsx(t.code,{children:`Display collapsed links`})]}),`
`,_.jsxs(t.li,{children:[`The dropdown with the collapsed links has `,_.jsx(t.code,{children:`aria-label="Collapsed links"`})]}),`
`]}),`
`,_.jsx(t.p,{children:_.jsx(t.a,{href:`https://www.w3.org/TR/wai-aria-practices/examples/breadcrumb/index.html`,rel:`nofollow`,children:`Learn more here.`})})]})}function g(e={}){let{wrapper:t}={...n(),...e.components};return t?_.jsx(t,{...e,children:_.jsx(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=o(),t(),r(),f(),s()})))()}v();export{g as default};