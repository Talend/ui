import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{i as t,r as n}from"./react-DLE7WleK.js";import{t as r}from"./jsx-runtime-L4tNkU3j.js";import{a as i,f as a,r as o,u as s}from"./blocks-xrC_G21t.js";import{a as c,c as l,d as u,f as d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./ButtonIcon.stories-CU8DF67X.js";import{n as b,t as x}from"./Status.block-BDbQzVkY.js";function S(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return w.jsxs(w.Fragment,{children:[w.jsx(s,{of:m}),`
`,w.jsx(x,{id:`buttonIcon`}),`
`,w.jsx(n.h1,{id:`buttonicon`,children:`ButtonIcon`}),`
`,w.jsx(n.p,{children:`This component should be used when icons are meant to be clicked on.`}),`
`,w.jsx(n.p,{children:`It handles the two largest usecases we have for clickable icons: actions and toggles.`}),`
`,w.jsxs(n.ul,{children:[`
`,w.jsx(n.li,{children:`Always try use when an icon is meant to be clicked on.`}),`
`,w.jsx(n.li,{children:`Always provide developers with copy for the tooltip.`}),`
`,w.jsx(n.li,{children:`If the button holds the ON / OFF state of something, then use the Toggle variants.`}),`
`,w.jsx(n.li,{children:`If the button is floating on top of something else, use the Floating variant.`}),`
`,w.jsx(n.li,{children:`Only use size XS when absolutely unavoidable.`}),`
`,w.jsx(n.li,{children:`Spacing between buttons should be at least 4px (XXS), 8px is best (XS).`}),`
`]}),`
`,w.jsx(n.h2,{id:`style`,children:`Style`}),`
`,w.jsx(n.h3,{id:`variations`,children:`Variations`}),`
`,w.jsx(o,{sourceState:`hidden`,of:u}),`
`,w.jsx(n.h4,{id:`default`,children:`Default`}),`
`,w.jsx(n.p,{children:`This is the go-to ButtonIcon for most generic actions.`}),`
`,w.jsx(o,{of:f}),`
`,w.jsx(n.h4,{id:`toggle`,children:`Toggle`}),`
`,w.jsx(n.p,{children:`If the button needs to hold an active / inactive state, then it is a Toggle.`}),`
`,w.jsx(n.p,{children:`Don’t use Toggles in series, opt for badge dropdowns instead.`}),`
`,w.jsx(o,{of:h}),`
`,w.jsx(n.h4,{id:`floating`,children:`Floating`}),`
`,w.jsx(n.p,{children:`This variant is only used when the button floats on top of content.`}),`
`,w.jsx(n.p,{children:`It could be it's sitting on top of a line connecting two nodes, or sticky on top of a draggable scene for instance.`}),`
`,w.jsx(o,{of:c}),`
`,w.jsx(n.h2,{id:`states`,children:`States`}),`
`,w.jsx(n.p,{children:`ButtonIcons can display a "loading" state for asynchronous actions.`}),`
`,w.jsx(n.h3,{id:`loading`,children:`Loading`}),`
`,w.jsx(n.p,{children:`Only use when necessary to avoid multiple clicks when the action is not instant.`}),`
`,w.jsx(o,{of:l}),`
`,w.jsx(n.h3,{id:`skeleton`,children:`Skeleton`}),`
`,w.jsx(n.p,{children:`Skeletons are placeholders for UIs that are not yet ready but will feature a ButtonIcon.`}),`
`,w.jsx(n.p,{children:`The Loading state is for asynchronous tasks where the Button (and the button only) represents a pending state.`}),`
`,w.jsxs(n.p,{children:[`Skeleton needs are handled by the Skeleton component. Use `,w.jsx(n.code,{children:`SkeletonButtonIcon`}),` or the right `,w.jsx(n.code,{children:`variant`}),` prop on `,w.jsx(n.code,{children:`Skeleton`}),`.`]}),`
`,w.jsx(o,{of:v}),`
`,w.jsx(n.p,{children:w.jsx(n.a,{href:`/docs/feedback-skeleton--docs`,children:`The Skeleton Documentation is over there!`})}),`
`,w.jsx(n.h2,{id:`interaction`,children:`Interaction`}),`
`,w.jsx(n.p,{children:`All buttons have interactive states for "hover", "active" and "disabled". A focus ring should also be displayed on keyboard navigation.`}),`
`,w.jsx(n.h2,{id:`content`,children:`Content`}),`
`,w.jsx(n.p,{children:`All ButtonIcons carry a tooltip on hover. The content of that tooltip should be short ("do something") and effective.`}),`
`,w.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,w.jsx(n.p,{children:`You have access to three components with curated props for each.`}),`
`,w.jsx(n.h3,{id:`buttonicon-1`,children:`ButtonIcon`}),`
`,w.jsx(o,{of:g}),`
`,w.jsx(i,{of:g}),`
`,w.jsx(n.h3,{id:`buttonicontoggle`,children:`ButtonIconToggle`}),`
`,w.jsx(o,{of:y}),`
`,w.jsx(i,{of:y}),`
`,w.jsx(n.h3,{id:`buttoniconfloating`,children:`ButtonIconFloating`}),`
`,w.jsx(o,{of:_}),`
`,w.jsx(i,{of:_}),`
`,w.jsx(n.h3,{id:`button-props`,children:`Button props`}),`
`,w.jsxs(n.p,{children:[`Of course all buttons can also use natural `,w.jsx(n.code,{children:`<button>`}),` attributes (but not `,w.jsx(n.code,{children:`classNames`}),` nor `,w.jsx(n.code,{children:`style`}),`).`]}),`
`,w.jsx(o,{of:p}),`
`,w.jsx(n.h2,{id:`accessibility`,children:`Accessibility`}),`
`,w.jsxs(n.p,{children:[`In order to be semantically correct, `,w.jsx(n.code,{children:`ButtonIconToggle`}),`'s active state is dependent on the `,w.jsx(n.code,{children:`aria-pressed`}),` attribute being set to `,w.jsx(n.code,{children:`true`}),`.`]}),`
`,w.jsxs(n.p,{children:[`This attribute is transparent to consumers of the component and providing the mandatory `,w.jsx(n.code,{children:`isActive`}),` prop will actually assign the correct `,w.jsx(n.code,{children:`aria-pressed`}),` value.`]})]})}function C(e={}){let{wrapper:n}={...t(),...e.components};return n?w.jsx(n,{...e,children:w.jsx(S,{...e})}):S(e)}var w;function T(){return(T=e((()=>{w=r(),n(),a(),d(),b()})))()}T();export{C as default};