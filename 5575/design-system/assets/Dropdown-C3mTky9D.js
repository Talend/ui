import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{i as t,r as n}from"./react-DLE7WleK.js";import{t as r}from"./jsx-runtime-L4tNkU3j.js";import{f as i,r as a,u as o}from"./blocks-xrC_G21t.js";import{i as s,t as c}from"./lib-esm-CDPfsiiJ.js";import{t as l}from"./src-C34gmjWH.js";import{Nt as u}from"./Enumeration-OpkEQApV.js";import{n as d,t as f}from"./Status.block-BDbQzVkY.js";import{a as p,c as m,i as h,l as g,o as _,r as v,s as y,t as b}from"./Dropdown.stories-CVNDY2ee.js";function x(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return s||C(`Use`,!1),s.Do||C(`Use.Do`,!0),w.jsxs(w.Fragment,{children:[w.jsx(o,{title:`Clickable/Dropdown`,component:u}),`
`,w.jsx(f,{id:`dropdown`}),`
`,w.jsx(n.h1,{id:`dropdown`,children:`Dropdown`}),`
`,w.jsx(n.p,{children:`A dropdown menu displays a list of available actions.`}),`
`,w.jsx(n.h2,{id:`style`,children:`Style`}),`
`,w.jsx(a,{sourceState:`hidden`,height:`35rem`,of:b}),`
`,w.jsx(n.h3,{id:`variations`,children:`Variations`}),`
`,w.jsx(n.p,{children:w.jsx(n.strong,{children:`With icons`})}),`
`,w.jsx(a,{height:`25rem`,of:h}),`
`,w.jsx(n.p,{children:w.jsx(n.strong,{children:`With dividers`})}),`
`,w.jsx(a,{height:`25rem`,of:v}),`
`,w.jsx(n.p,{children:w.jsx(n.strong,{children:`With titles`})}),`
`,w.jsx(n.p,{children:`Use titles in combination with dividers to group menu contents together under headings that make sense.`}),`
`,w.jsx(a,{height:`25rem`,of:m}),`
`,w.jsx(n.p,{children:w.jsx(n.strong,{children:`Max height`})}),`
`,w.jsx(n.p,{children:`The max-height of a dropdown is 32rem (320px). A scroll-bar has to be added after exceeding 32rem longer items.
This rule is not applicable for the header-bar dropdowns.`}),`
`,w.jsx(a,{sourceState:`hidden`,height:`36rem`,of:_}),`
`,w.jsx(n.h2,{id:`states`,children:`States`}),`
`,w.jsx(n.h2,{id:`content`,children:`Content`}),`
`,w.jsx(s,{children:w.jsx(s.Do,{children:w.jsx(`ul`,{children:w.jsx(`li`,{children:w.jsx(n.p,{children:`Keep menu items to a single line of text as much as possible. If not, when the label is too
long for the available horizontal space, it wraps to form another line.`})})})})}),`
`,w.jsx(a,{sourceState:`hidden`,height:`25rem`,of:p}),`
`,w.jsx(n.h2,{id:`interactions`,children:`Interactions`}),`
`,w.jsx(n.p,{children:`N/A`}),`
`,w.jsx(n.h2,{id:`accessibility`,children:`Accessibility`}),`
`,w.jsxs(n.ul,{children:[`
`,w.jsxs(n.li,{children:[`
`,w.jsxs(n.p,{children:[`Press `,w.jsx(`kbd`,{children:`Tabs`}),` to focus on the dropdown`]}),`
`]}),`
`,w.jsxs(n.li,{children:[`
`,w.jsxs(n.p,{children:[`Press `,w.jsx(`kbd`,{children:`Up Arrow`}),` or `,w.jsx(`kbd`,{children:`Down Arrow`}),` to navigate in the dropdown menu`]}),`
`]}),`
`,w.jsxs(n.li,{children:[`
`,w.jsxs(n.p,{children:[`Press `,w.jsx(`kbd`,{children:`Space`}),` or `,w.jsx(`kbd`,{children:`Enter`}),` to activate the dropdown menu item`]}),`
`]}),`
`,w.jsxs(n.li,{children:[`
`,w.jsxs(n.p,{children:[`Press `,w.jsx(`kbd`,{children:`Escape`}),` to close the dropdown menu`]}),`
`]}),`
`,w.jsxs(n.li,{children:[`
`,w.jsxs(n.p,{children:[`Use `,w.jsx(n.code,{children:`aria-label`}),` to describe the menu's contents / objective`]}),`
`]}),`
`]}),`
`,w.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,w.jsx(n.h3,{id:`anatomy`,children:`Anatomy`}),`
`,w.jsx(n.p,{children:`Dropdowns have two parts: a disclosure and a popover.`}),`
`,w.jsx(n.p,{children:w.jsx(n.strong,{children:`Disclosure`})}),`
`,w.jsxs(n.p,{children:[`The disclosure can be any `,w.jsx(n.code,{children:`Clickable`}),` element. `,w.jsx(n.a,{href:`/docs/clickable-about--docs`,children:`You can find them here.`})]}),`
`,w.jsxs(n.p,{children:[`The `,w.jsx(n.code,{children:`isDropdown`}),` props of `,w.jsx(n.code,{children:`Button`}),` is mandatory.`]}),`
`,w.jsxs(n.p,{children:[`The disclosure is passed as a child to `,w.jsx(n.code,{children:`<Dropdown>`}),`:`]}),`
`,w.jsx(n.pre,{children:w.jsx(n.code,{className:`language-tsx`,children:`<Dropdown items={[...]}>
    <ButtonPrimary onClick={() => {}} isDropdown>My menu</ButtonPrimary>
</Dropdown>
`})}),`
`,w.jsx(n.p,{children:w.jsx(n.strong,{children:`The popover`})}),`
`,w.jsxs(n.p,{children:[`The popover contents are strongly typed. To list them, you need to fill the `,w.jsx(n.code,{children:`items`}),` props on `,w.jsx(n.code,{children:`Dropdown`}),`:`]}),`
`,w.jsx(n.pre,{children:w.jsx(n.code,{className:`language-tsx`,children:`<Dropdown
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
`,w.jsx(n.h3,{id:`router-links`,children:`Router links`}),`
`,w.jsxs(n.p,{children:[`The `,w.jsx(n.code,{children:`items`}),` prop of `,w.jsx(n.code,{children:`Dropdown`}),` accepts 4 types: links, buttons, titles and dividers.`]}),`
`,w.jsxs(n.p,{children:[`When it comes to links, you can override the default `,w.jsx(n.code,{children:`<a>`}),` element and use a React-Router `,w.jsx(n.code,{children:`Link`}),` instead:`]}),`
`,w.jsx(a,{height:`25rem`,of:y})]})}function S(e={}){let{wrapper:n}={...t(),...e.components};return n?w.jsx(n,{...e,children:w.jsx(x,{...e})}):x(e)}function C(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var w;function T(){return(T=e((()=>{w=r(),n(),i(),c(),l(),g(),d()})))()}T();export{S as default};