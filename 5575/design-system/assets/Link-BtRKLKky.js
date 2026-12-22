import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{i as t,r as n}from"./react-DLE7WleK.js";import{t as r}from"./jsx-runtime-L4tNkU3j.js";import{a as i,f as a,r as o,u as s}from"./blocks-xrC_G21t.js";import{i as c,t as l}from"./lib-esm-CDPfsiiJ.js";import{t as u}from"./src-C34gmjWH.js";import{Ot as d}from"./Enumeration-OpkEQApV.js";import{n as f,t as p}from"./Status.block-BDbQzVkY.js";import{a as m,c as h,l as g,n as _,o as v,r as y,s as b,t as x,u as S}from"./Link.stories-BaRc2jhO.js";import{r as C,t as w}from"./LinkAsButton.stories-BNJzgpmv.js";function T(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,...t(),...e.components};return c||D(`Use`,!1),c.Do||D(`Use.Do`,!0),c.Dont||D(`Use.Dont`,!0),O.jsxs(O.Fragment,{children:[O.jsx(s,{title:`Clickable/Link`,component:d}),`
`,O.jsx(p,{id:`link`}),`
`,O.jsx(n.h1,{id:`link`,children:`Link`}),`
`,O.jsx(n.p,{children:`Link is used for navigation.`}),`
`,O.jsxs(n.p,{children:[`If you use a link for triggering an action on the page, you must consider using a `,O.jsx(n.a,{href:`/docs/clickable-button--docs`,children:`Button`}),` instead.`]}),`
`,O.jsxs(n.p,{children:[`Still need to be convinced? Please, take the time to read `,O.jsx(n.a,{href:`https://marcysutton.com/links-vs-buttons-in-modern-web-applications`,rel:`nofollow`,children:`this article written by Marcy Sutton`}),`.`]}),`
`,O.jsx(n.h2,{id:`states`,children:`States`}),`
`,O.jsx(n.h3,{id:`default`,children:`Default`}),`
`,O.jsx(o,{of:x}),`
`,O.jsx(n.h3,{id:`with-icon`,children:`With icon`}),`
`,O.jsx(o,{of:g}),`
`,O.jsx(n.h3,{id:`multi-lines`,children:`Multi lines`}),`
`,O.jsx(o,{of:m}),`
`,O.jsx(n.h3,{id:`disabled`,children:`Disabled`}),`
`,O.jsx(n.p,{children:`When the link is disabled the whole component is displayed with $opacity.disabled.`}),`
`,O.jsx(o,{of:_}),`
`,O.jsx(n.h3,{id:`external`,children:`External`}),`
`,O.jsx(n.p,{children:`When the link targets a new domain, we add an external-link icon right after.`}),`
`,O.jsx(o,{of:y}),`
`,O.jsxs(n.p,{children:[`Even if it's the same domain, when the link opens in a new window or tab, the title `,O.jsx(n.code,{children:`open in a new tab`}),` is added or appended to an existing title.`]}),`
`,O.jsx(o,{of:b}),`
`,O.jsxs(n.p,{children:[`The attribute `,O.jsx(n.code,{children:`rel="noopener noreferrer"`}),` is added if its target is `,O.jsx(n.code,{children:`_blank`}),`.`]}),`
`,O.jsx(n.h3,{id:`router-links`,children:`Router links`}),`
`,O.jsxs(n.p,{children:[`In React SPAs, most links are handled by libraries such as React Router. `,O.jsx(n.code,{children:`Link`}),` takes that into account.`]}),`
`,O.jsx(o,{of:v}),`
`,O.jsx(n.h3,{id:`as-a-button`,children:`As a button`}),`
`,O.jsxs(n.p,{children:[`In extreme cases we do not condone, you may need the style of a link but the behavior of a button.
If your action open a new tab, you can use the `,O.jsx(n.code,{children:`openInNewTab`}),` props to trigger the display of the `,O.jsx(n.code,{children:`external-link`}),` icon, and add `,O.jsx(n.code,{children:`open in a new tab`}),` in the link title.`]}),`
`,O.jsx(o,{of:w}),`
`,O.jsx(i,{of:w}),`
`,O.jsx(n.h2,{id:`content`,children:`Content`}),`
`,O.jsx(n.p,{children:`Link labels should be specific and clear enough to increase the likelihood that users will quickly understand the link as they scan and process the page. There's no maximum word count for links, but the best practice is to be as succinct as possible.`}),`
`,O.jsxs(c,{children:[O.jsx(c.Do,{children:O.jsxs(`ul`,{children:[O.jsx(`li`,{children:O.jsx(n.p,{children:`Use a meaningful link text which communicates to users what they'll exactly find on the
other side of the click.`})}),O.jsx(`li`,{children:O.jsx(n.p,{children:`Make link text stand alone—it should make sense without any of the surrounding text as users
tend to scan UI.`})}),O.jsx(`li`,{children:O.jsx(n.p,{children:`Frontload link text with keywords and use the rest of the label text to increase user
understanding.`})})]})}),O.jsx(c.Dont,{children:O.jsxs(`ul`,{children:[O.jsx(`li`,{children:O.jsx(n.p,{children:`Avoid vague or repetative text for links. For example, don't use the text "Click here" or
"See this document" for links.`})}),O.jsx(`li`,{children:`Don't use a URL as link text.`})]})})]}),`
`,O.jsx(n.h2,{id:`interaction`,children:`Interaction`}),`
`,O.jsx(n.p,{children:`Text underline appears while hovering the link and disappears as soon as the mouse is out of its clickable area with a smooth animation.`}),`
`,O.jsx(n.h2,{id:`accessibility`,children:`Accessibility`}),`
`,O.jsxs(n.p,{children:[`Press `,O.jsx(`kbd`,{children:`TABS`}),` to focus on a link`]}),`
`,O.jsxs(n.p,{children:[`Press `,O.jsx(`kbd`,{children:`ENTER`}),` to open a link`]}),`
`,O.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,O.jsx(o,{of:h}),`
`,O.jsx(i,{of:h})]})}function E(e={}){let{wrapper:n}={...t(),...e.components};return n?O.jsx(n,{...e,children:O.jsx(T,{...e})}):T(e)}function D(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var O;function k(){return(k=e((()=>{O=r(),n(),a(),l(),S(),C(),u(),f()})))()}k();export{E as default};