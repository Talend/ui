import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,L as n,f as r,r as i,u as a}from"./blocks-D5ODihs1.js";import{t as o}from"./jsx-runtime-x_iW0LEf.js";import{i as s,t as c}from"./lib-esm-DE9wMNDi.js";import{t as l}from"./src-D2BpvhtI.js";import{Nt as u}from"./Enumeration-CzM-LMHW.js";import{n as d,t as f}from"./Status.block-lLtyrMR6.js";import{a as p,c as m,i as h,l as g,o as _,r as v,s as y,t as b}from"./Dropdown.stories-qQnDUhA0.js";function x(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return s||C(`Use`,!1),s.Do||C(`Use.Do`,!0),w.jsxs(w.Fragment,{children:[w.jsx(a,{title:`Clickable/Dropdown`,component:u}),`
`,w.jsx(f,{id:`dropdown`}),`
`,w.jsx(t.h1,{id:`dropdown`,children:`Dropdown`}),`
`,w.jsx(t.p,{children:`A dropdown menu displays a list of available actions.`}),`
`,w.jsx(t.h2,{id:`style`,children:`Style`}),`
`,w.jsx(i,{sourceState:`hidden`,height:`35rem`,of:b}),`
`,w.jsx(t.h3,{id:`variations`,children:`Variations`}),`
`,w.jsx(t.p,{children:w.jsx(t.strong,{children:`With icons`})}),`
`,w.jsx(i,{height:`25rem`,of:h}),`
`,w.jsx(t.p,{children:w.jsx(t.strong,{children:`With dividers`})}),`
`,w.jsx(i,{height:`25rem`,of:v}),`
`,w.jsx(t.p,{children:w.jsx(t.strong,{children:`With titles`})}),`
`,w.jsx(t.p,{children:`Use titles in combination with dividers to group menu contents together under headings that make sense.`}),`
`,w.jsx(i,{height:`25rem`,of:m}),`
`,w.jsx(t.p,{children:w.jsx(t.strong,{children:`Max height`})}),`
`,w.jsx(t.p,{children:`The max-height of a dropdown is 32rem (320px). A scroll-bar has to be added after exceeding 32rem longer items.
This rule is not applicable for the header-bar dropdowns.`}),`
`,w.jsx(i,{sourceState:`hidden`,height:`36rem`,of:_}),`
`,w.jsx(t.h2,{id:`states`,children:`States`}),`
`,w.jsx(t.h2,{id:`content`,children:`Content`}),`
`,w.jsx(s,{children:w.jsx(s.Do,{children:w.jsx(`ul`,{children:w.jsx(`li`,{children:w.jsx(t.p,{children:`Keep menu items to a single line of text as much as possible. If not, when the label is too
long for the available horizontal space, it wraps to form another line.`})})})})}),`
`,w.jsx(i,{sourceState:`hidden`,height:`25rem`,of:p}),`
`,w.jsx(t.h2,{id:`interactions`,children:`Interactions`}),`
`,w.jsx(t.p,{children:`N/A`}),`
`,w.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,w.jsxs(t.ul,{children:[`
`,w.jsxs(t.li,{children:[`
`,w.jsxs(t.p,{children:[`Press `,w.jsx(`kbd`,{children:`Tabs`}),` to focus on the dropdown`]}),`
`]}),`
`,w.jsxs(t.li,{children:[`
`,w.jsxs(t.p,{children:[`Press `,w.jsx(`kbd`,{children:`Up Arrow`}),` or `,w.jsx(`kbd`,{children:`Down Arrow`}),` to navigate in the dropdown menu`]}),`
`]}),`
`,w.jsxs(t.li,{children:[`
`,w.jsxs(t.p,{children:[`Press `,w.jsx(`kbd`,{children:`Space`}),` or `,w.jsx(`kbd`,{children:`Enter`}),` to activate the dropdown menu item`]}),`
`]}),`
`,w.jsxs(t.li,{children:[`
`,w.jsxs(t.p,{children:[`Press `,w.jsx(`kbd`,{children:`Escape`}),` to close the dropdown menu`]}),`
`]}),`
`,w.jsxs(t.li,{children:[`
`,w.jsxs(t.p,{children:[`Use `,w.jsx(t.code,{children:`aria-label`}),` to describe the menu's contents / objective`]}),`
`]}),`
`]}),`
`,w.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,w.jsx(t.h3,{id:`anatomy`,children:`Anatomy`}),`
`,w.jsx(t.p,{children:`Dropdowns have two parts: a disclosure and a popover.`}),`
`,w.jsx(t.p,{children:w.jsx(t.strong,{children:`Disclosure`})}),`
`,w.jsxs(t.p,{children:[`The disclosure can be any `,w.jsx(t.code,{children:`Clickable`}),` element. `,w.jsx(t.a,{href:`/docs/clickable-about--docs`,children:`You can find them here.`})]}),`
`,w.jsxs(t.p,{children:[`The `,w.jsx(t.code,{children:`isDropdown`}),` props of `,w.jsx(t.code,{children:`Button`}),` is mandatory.`]}),`
`,w.jsxs(t.p,{children:[`The disclosure is passed as a child to `,w.jsx(t.code,{children:`<Dropdown>`}),`:`]}),`
`,w.jsx(t.pre,{children:w.jsx(t.code,{className:`language-tsx`,children:`<Dropdown items={[...]}>
    <ButtonPrimary onClick={() => {}} isDropdown>My menu</ButtonPrimary>
</Dropdown>
`})}),`
`,w.jsx(t.p,{children:w.jsx(t.strong,{children:`The popover`})}),`
`,w.jsxs(t.p,{children:[`The popover contents are strongly typed. To list them, you need to fill the `,w.jsx(t.code,{children:`items`}),` props on `,w.jsx(t.code,{children:`Dropdown`}),`:`]}),`
`,w.jsx(t.pre,{children:w.jsx(t.code,{className:`language-tsx`,children:`<Dropdown
	items={[
		{
			type: 'link',
			href: '/relativeLink',
			label: 'Relative link example',
            icon: 'talend-plus', // Optional
		},
		{
			type: 'link',
			as: <RouterLink to="/route" />,
			label: 'Router link example',
            icon: 'talend-plus', // Optional
		},
        {
			type: 'button',
			onClick: () => logout(),
			label: 'Button example',
            icon: 'talend-plus', // Optional
		},
        {
			type: 'title',
			label: 'Title example',
		},
        {
			type: 'divider',
		},
	]}
    ...
`})}),`
`,w.jsx(t.h3,{id:`router-links`,children:`Router links`}),`
`,w.jsxs(t.p,{children:[`The `,w.jsx(t.code,{children:`items`}),` prop of `,w.jsx(t.code,{children:`Dropdown`}),` accepts 4 types: links, buttons, titles and dividers.`]}),`
`,w.jsxs(t.p,{children:[`When it comes to links, you can override the default `,w.jsx(t.code,{children:`<a>`}),` element and use a React-Router `,w.jsx(t.code,{children:`Link`}),` instead:`]}),`
`,w.jsx(i,{height:`25rem`,of:y})]})}function S(e={}){let{wrapper:t}={...n(),...e.components};return t?w.jsx(t,{...e,children:w.jsx(x,{...e})}):x(e)}function C(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var w;function T(){return(T=e((()=>{w=o(),t(),r(),c(),l(),g(),d()})))()}T();export{S as default};