import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,L as n,a as r,f as i,r as a,u as o}from"./blocks-D5ODihs1.js";import{t as s}from"./jsx-runtime-x_iW0LEf.js";import{i as c,t as l}from"./lib-esm-DE9wMNDi.js";import{t as u}from"./src-D2BpvhtI.js";import{Ot as d}from"./Enumeration-CzM-LMHW.js";import{n as f,t as p}from"./Status.block-lLtyrMR6.js";import{a as m,c as h,l as g,n as _,o as v,r as y,s as b,t as x,u as S}from"./Link.stories-C6Yi2-lC.js";import{r as C,t as w}from"./LinkAsButton.stories-BfVVGG46.js";function T(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,...n(),...e.components};return c||D(`Use`,!1),c.Do||D(`Use.Do`,!0),c.Dont||D(`Use.Dont`,!0),O.jsxs(O.Fragment,{children:[O.jsx(o,{title:`Clickable/Link`,component:d}),`
`,O.jsx(p,{id:`link`}),`
`,O.jsx(t.h1,{id:`link`,children:`Link`}),`
`,O.jsx(t.p,{children:`Link is used for navigation.`}),`
`,O.jsxs(t.p,{children:[`If you use a link for triggering an action on the page, you must consider using a `,O.jsx(t.a,{href:`/docs/clickable-button--docs`,children:`Button`}),` instead.`]}),`
`,O.jsxs(t.p,{children:[`Still need to be convinced? Please, take the time to read `,O.jsx(t.a,{href:`https://marcysutton.com/links-vs-buttons-in-modern-web-applications`,rel:`nofollow`,children:`this article written by Marcy Sutton`}),`.`]}),`
`,O.jsx(t.h2,{id:`states`,children:`States`}),`
`,O.jsx(t.h3,{id:`default`,children:`Default`}),`
`,O.jsx(a,{of:x}),`
`,O.jsx(t.h3,{id:`with-icon`,children:`With icon`}),`
`,O.jsx(a,{of:g}),`
`,O.jsx(t.h3,{id:`multi-lines`,children:`Multi lines`}),`
`,O.jsx(a,{of:m}),`
`,O.jsx(t.h3,{id:`disabled`,children:`Disabled`}),`
`,O.jsx(t.p,{children:`When the link is disabled the whole component is displayed with $opacity.disabled.`}),`
`,O.jsx(a,{of:_}),`
`,O.jsx(t.h3,{id:`external`,children:`External`}),`
`,O.jsx(t.p,{children:`When the link targets a new domain, we add an external-link icon right after.`}),`
`,O.jsx(a,{of:y}),`
`,O.jsxs(t.p,{children:[`Even if it's the same domain, when the link opens in a new window or tab, the title `,O.jsx(t.code,{children:`open in a new tab`}),` is added or appended to an existing title.`]}),`
`,O.jsx(a,{of:b}),`
`,O.jsxs(t.p,{children:[`The attribute `,O.jsx(t.code,{children:`rel="noopener noreferrer"`}),` is added if its target is `,O.jsx(t.code,{children:`_blank`}),`.`]}),`
`,O.jsx(t.h3,{id:`router-links`,children:`Router links`}),`
`,O.jsxs(t.p,{children:[`In React SPAs, most links are handled by libraries such as React Router. `,O.jsx(t.code,{children:`Link`}),` takes that into account.`]}),`
`,O.jsx(a,{of:v}),`
`,O.jsx(t.h3,{id:`as-a-button`,children:`As a button`}),`
`,O.jsxs(t.p,{children:[`In extreme cases we do not condone, you may need the style of a link but the behavior of a button.
If your action open a new tab, you can use the `,O.jsx(t.code,{children:`openInNewTab`}),` props to trigger the display of the `,O.jsx(t.code,{children:`external-link`}),` icon, and add `,O.jsx(t.code,{children:`open in a new tab`}),` in the link title.`]}),`
`,O.jsx(a,{of:w}),`
`,O.jsx(r,{of:w}),`
`,O.jsx(t.h2,{id:`content`,children:`Content`}),`
`,O.jsx(t.p,{children:`Link labels should be specific and clear enough to increase the likelihood that users will quickly understand the link as they scan and process the page. There's no maximum word count for links, but the best practice is to be as succinct as possible.`}),`
`,O.jsxs(c,{children:[O.jsx(c.Do,{children:O.jsxs(`ul`,{children:[O.jsx(`li`,{children:O.jsx(t.p,{children:`Use a meaningful link text which communicates to users what they'll exactly find on the
other side of the click.`})}),O.jsx(`li`,{children:O.jsx(t.p,{children:`Make link text stand alone—it should make sense without any of the surrounding text as users
tend to scan UI.`})}),O.jsx(`li`,{children:O.jsx(t.p,{children:`Frontload link text with keywords and use the rest of the label text to increase user
understanding.`})})]})}),O.jsx(c.Dont,{children:O.jsxs(`ul`,{children:[O.jsx(`li`,{children:O.jsx(t.p,{children:`Avoid vague or repetative text for links. For example, don't use the text "Click here" or
"See this document" for links.`})}),O.jsx(`li`,{children:`Don't use a URL as link text.`})]})})]}),`
`,O.jsx(t.h2,{id:`interaction`,children:`Interaction`}),`
`,O.jsx(t.p,{children:`Text underline appears while hovering the link and disappears as soon as the mouse is out of its clickable area with a smooth animation.`}),`
`,O.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,O.jsxs(t.p,{children:[`Press `,O.jsx(`kbd`,{children:`TABS`}),` to focus on a link`]}),`
`,O.jsxs(t.p,{children:[`Press `,O.jsx(`kbd`,{children:`ENTER`}),` to open a link`]}),`
`,O.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,O.jsx(a,{of:h}),`
`,O.jsx(r,{of:h})]})}function E(e={}){let{wrapper:t}={...n(),...e.components};return t?O.jsx(t,{...e,children:O.jsx(T,{...e})}):T(e)}function D(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var O;function k(){return(k=e((()=>{O=s(),t(),i(),l(),S(),C(),u(),f()})))()}k();export{E as default};