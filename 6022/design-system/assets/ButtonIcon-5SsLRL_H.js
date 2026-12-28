import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,L as n,a as r,f as i,r as a,u as o}from"./blocks-D5ODihs1.js";import{t as s}from"./jsx-runtime-x_iW0LEf.js";import{a as c,c as l,d as u,f as d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./ButtonIcon.stories-BowNqAYl.js";import{n as b,t as x}from"./Status.block-lLtyrMR6.js";function S(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return w.jsxs(w.Fragment,{children:[w.jsx(o,{of:m}),`
`,w.jsx(x,{id:`buttonIcon`}),`
`,w.jsx(t.h1,{id:`buttonicon`,children:`ButtonIcon`}),`
`,w.jsx(t.p,{children:`This component should be used when icons are meant to be clicked on.`}),`
`,w.jsx(t.p,{children:`It handles the two largest usecases we have for clickable icons: actions and toggles.`}),`
`,w.jsxs(t.ul,{children:[`
`,w.jsx(t.li,{children:`Always try use when an icon is meant to be clicked on.`}),`
`,w.jsx(t.li,{children:`Always provide developers with copy for the tooltip.`}),`
`,w.jsx(t.li,{children:`If the button holds the ON / OFF state of something, then use the Toggle variants.`}),`
`,w.jsx(t.li,{children:`If the button is floating on top of something else, use the Floating variant.`}),`
`,w.jsx(t.li,{children:`Only use size XS when absolutely unavoidable.`}),`
`,w.jsx(t.li,{children:`Spacing between buttons should be at least 4px (XXS), 8px is best (XS).`}),`
`]}),`
`,w.jsx(t.h2,{id:`style`,children:`Style`}),`
`,w.jsx(t.h3,{id:`variations`,children:`Variations`}),`
`,w.jsx(a,{sourceState:`hidden`,of:u}),`
`,w.jsx(t.h4,{id:`default`,children:`Default`}),`
`,w.jsx(t.p,{children:`This is the go-to ButtonIcon for most generic actions.`}),`
`,w.jsx(a,{of:f}),`
`,w.jsx(t.h4,{id:`toggle`,children:`Toggle`}),`
`,w.jsx(t.p,{children:`If the button needs to hold an active / inactive state, then it is a Toggle.`}),`
`,w.jsx(t.p,{children:`Don’t use Toggles in series, opt for badge dropdowns instead.`}),`
`,w.jsx(a,{of:h}),`
`,w.jsx(t.h4,{id:`floating`,children:`Floating`}),`
`,w.jsx(t.p,{children:`This variant is only used when the button floats on top of content.`}),`
`,w.jsx(t.p,{children:`It could be it's sitting on top of a line connecting two nodes, or sticky on top of a draggable scene for instance.`}),`
`,w.jsx(a,{of:c}),`
`,w.jsx(t.h2,{id:`states`,children:`States`}),`
`,w.jsx(t.p,{children:`ButtonIcons can display a "loading" state for asynchronous actions.`}),`
`,w.jsx(t.h3,{id:`loading`,children:`Loading`}),`
`,w.jsx(t.p,{children:`Only use when necessary to avoid multiple clicks when the action is not instant.`}),`
`,w.jsx(a,{of:l}),`
`,w.jsx(t.h3,{id:`skeleton`,children:`Skeleton`}),`
`,w.jsx(t.p,{children:`Skeletons are placeholders for UIs that are not yet ready but will feature a ButtonIcon.`}),`
`,w.jsx(t.p,{children:`The Loading state is for asynchronous tasks where the Button (and the button only) represents a pending state.`}),`
`,w.jsxs(t.p,{children:[`Skeleton needs are handled by the Skeleton component. Use `,w.jsx(t.code,{children:`SkeletonButtonIcon`}),` or the right `,w.jsx(t.code,{children:`variant`}),` prop on `,w.jsx(t.code,{children:`Skeleton`}),`.`]}),`
`,w.jsx(a,{of:v}),`
`,w.jsx(t.p,{children:w.jsx(t.a,{href:`/docs/feedback-skeleton--docs`,children:`The Skeleton Documentation is over there!`})}),`
`,w.jsx(t.h2,{id:`interaction`,children:`Interaction`}),`
`,w.jsx(t.p,{children:`All buttons have interactive states for "hover", "active" and "disabled". A focus ring should also be displayed on keyboard navigation.`}),`
`,w.jsx(t.h2,{id:`content`,children:`Content`}),`
`,w.jsx(t.p,{children:`All ButtonIcons carry a tooltip on hover. The content of that tooltip should be short ("do something") and effective.`}),`
`,w.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,w.jsx(t.p,{children:`You have access to three components with curated props for each.`}),`
`,w.jsx(t.h3,{id:`buttonicon-1`,children:`ButtonIcon`}),`
`,w.jsx(a,{of:g}),`
`,w.jsx(r,{of:g}),`
`,w.jsx(t.h3,{id:`buttonicontoggle`,children:`ButtonIconToggle`}),`
`,w.jsx(a,{of:y}),`
`,w.jsx(r,{of:y}),`
`,w.jsx(t.h3,{id:`buttoniconfloating`,children:`ButtonIconFloating`}),`
`,w.jsx(a,{of:_}),`
`,w.jsx(r,{of:_}),`
`,w.jsx(t.h3,{id:`button-props`,children:`Button props`}),`
`,w.jsxs(t.p,{children:[`Of course all buttons can also use natural `,w.jsx(t.code,{children:`<button>`}),` attributes (but not `,w.jsx(t.code,{children:`classNames`}),` nor `,w.jsx(t.code,{children:`style`}),`).`]}),`
`,w.jsx(a,{of:p}),`
`,w.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,w.jsxs(t.p,{children:[`In order to be semantically correct, `,w.jsx(t.code,{children:`ButtonIconToggle`}),`'s active state is dependent on the `,w.jsx(t.code,{children:`aria-pressed`}),` attribute being set to `,w.jsx(t.code,{children:`true`}),`.`]}),`
`,w.jsxs(t.p,{children:[`This attribute is transparent to consumers of the component and providing the mandatory `,w.jsx(t.code,{children:`isActive`}),` prop will actually assign the correct `,w.jsx(t.code,{children:`aria-pressed`}),` value.`]})]})}function C(e={}){let{wrapper:t}={...n(),...e.components};return t?w.jsx(t,{...e,children:w.jsx(S,{...e})}):S(e)}var w;function T(){return(T=e((()=>{w=s(),t(),i(),d(),b()})))()}T();export{C as default};