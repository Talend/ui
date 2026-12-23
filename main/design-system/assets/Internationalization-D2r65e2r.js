import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{I as t,L as n,f as r,u as i}from"./blocks-D5ODihs1.js";import{t as a}from"./jsx-runtime-x_iW0LEf.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...n(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(i,{title:`Content/Internationalization`}),`
`,c.jsx(t.h1,{id:`internationalization`,children:`Internationalization`}),`
`,c.jsx(t.h2,{id:`naming-conventions-for-string-ids`,children:`Naming conventions for string IDs`}),`
`,c.jsx(t.p,{children:`Currently, not all string IDs visible in XTM give hints to what is the string.
We need to have an identifier in the ID which says what is the string.
This will help giving some context during the validation process in XTM.`}),`
`,c.jsx(t.p,{children:`Please follow any of the below templates when adding IDs to your strings:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Standalone strings: `,c.jsx(t.code,{children:`<feature*or_element>*<qualifier>_<anything_you_want>`}),` examples: notification*title_success, preparation_import_tooltip, job_submit_engine_error`]}),`
`,c.jsxs(t.li,{children:[`Fragmented strings: `,c.jsx(t.code,{children:`<feature_or_element>*<qualifier>_frag_<anything_you_want>`}),` ex: Where`,c.jsx(t.code,{children:`<qualifier>`}),` gives a hint to what or where is the string in the UI and frag indicates that th string is part of larger string.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`updating-default-values-on-dev-repositories`,children:`Updating default values on dev repositories`}),`
`,c.jsxs(t.p,{children:[`Currently, if engineers or developers do any updates to defaultValues on their branches, they can test and validate their updates only after the strings go through the localization process because we publish the `,c.jsx(t.code,{children:`*_en`}),` files from the `,c.jsx(t.code,{children:`i18n-product`}),` repo.
In case you'll need an urgent testing for your updates on your repo, you can use new keys for the strings you want to modify:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Update the text of the existing string according to your needs.`}),`
`,c.jsxs(t.li,{children:[`Modify the ID of the string by adding a numeric suffix preceded by an underscore to its end: `,c.jsx(t.code,{children:`<initial ID>_1`}),`.`]}),`
`,c.jsx(t.li,{children:`This helps the system processing the string as if it were new while we keep trace of the changes made.
This helps you testing and validating your changes shortly.`}),`
`,c.jsx(t.li,{children:`Delete the string with the legacy ID.`}),`
`,c.jsx(t.li,{children:`If there are multiple occurrences of the same string, update all of them and their IDs similarly and delete the legacy strings.`}),`
`,c.jsxs(t.li,{children:[`Use sequential numeric suffixes to update the same string more than once: `,c.jsx(t.code,{children:`<initial ID>_2`}),`, `,c.jsx(t.code,{children:`<initial ID>_3`}),`, etc.`]}),`
`,c.jsx(t.li,{children:`If you think the change you're doing is important or big, create a Jira ticket to the loc team in the I18N project.`}),`
`,c.jsxs(t.li,{children:[`Perform the final QA on the `,c.jsx(t.code,{children:`*_en`}),` files as usual at the end of the loc process.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),r()})))()}l();export{s as default};