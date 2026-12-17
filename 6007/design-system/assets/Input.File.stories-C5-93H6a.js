import{j as e}from"./index-DtpqkA6i.js";import"./DialogBackdrop-ZRFkTL_5.js";import{F as l,a}from"./Skeleton-DZaLf0Tv.js";import"./iframe-BKbu-a3j.js";import"./useCopyToClipboard-CpF5MEHv.js";import"./index-CXxfuOr6.js";import"./TalendDesignTokens-JgHEBmOa.js";const s={title:"Form/Fields/File",component:l.File},i=()=>e.jsxs(a,{gap:"M",justify:"stretch",align:"stretch",children:[e.jsx(l.File,{name:"file",label:"File"}),e.jsx(l.File,{name:"file",label:"File disabled",disabled:!0}),e.jsx(l.File,{name:"file",label:"File read-only",readOnly:!0}),e.jsx(l.File,{name:"file",label:"File filled",files:["filename.xlsx"]}),e.jsx(l.File,{name:"file",label:"File filled disabled",files:["filename.xlsx"],disabled:!0}),e.jsx(l.File,{name:"file",label:"File filled read-only",files:["filename.xlsx"],readOnly:!0})]}),t=()=>e.jsxs(a,{gap:"M",justify:"stretch",align:"stretch",children:[e.jsx(l.File,{name:"file",multiple:!0,label:"File multiple"}),e.jsx(l.File,{name:"file",multiple:!0,label:"File multiple disabled",disabled:!0}),e.jsx(l.File,{name:"file",multiple:!0,label:"File multiple read-only",readOnly:!0}),e.jsx(l.File,{name:"file",multiple:!0,label:"File multiple filled",files:["filename.xlsx","filename2.xlsx"]}),e.jsx(l.File,{name:"file",multiple:!0,label:"File multiple filled disabled",files:["filename.xlsx","filename2.xlsx"],disabled:!0}),e.jsx(l.File,{name:"file",multiple:!0,label:"File multiple filled read-only",files:["filename.xlsx","filename2.xlsx"],readOnly:!0})]}),r=()=>e.jsxs(a,{gap:"M",justify:"stretch",align:"stretch",children:[e.jsx(l.File,{name:"file",label:"File error",hasError:!0,description:"This field is required"}),e.jsx(l.File,{name:"file",label:"File filled error",files:["filename.xlsx"],hasError:!0,description:"File extension should be .pdf"}),e.jsx(l.File,{name:"file",multiple:!0,label:"File multiple error",hasError:!0,description:"This field is required"}),e.jsx(l.File,{name:"file",multiple:!0,label:"File multiple filled error",files:["filename.xlsx","filename2.xlsx"],hasError:!0,description:"3 files are necessary"})]}),n=["File","FileMultiple","FileError"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.File name="file" label="File" />
		<Form.File name="file" label="File disabled" disabled />
		<Form.File name="file" label="File read-only" readOnly />
		<Form.File name="file" label="File filled" files={['filename.xlsx']} />
		<Form.File name="file" label="File filled disabled" files={['filename.xlsx']} disabled />
		<Form.File name="file" label="File filled read-only" files={['filename.xlsx']} readOnly />
	</StackVertical>
)`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.File name="file" multiple label="File multiple" />
		<Form.File name="file" multiple label="File multiple disabled" disabled />
		<Form.File name="file" multiple label="File multiple read-only" readOnly />
		<Form.File
			name="file"
			multiple
			label="File multiple filled"
			files={['filename.xlsx', 'filename2.xlsx']}
		/>
		<Form.File
			name="file"
			multiple
			label="File multiple filled disabled"
			files={['filename.xlsx', 'filename2.xlsx']}
			disabled
		/>
		<Form.File
			name="file"
			multiple
			label="File multiple filled read-only"
			files={['filename.xlsx', 'filename2.xlsx']}
			readOnly
		/>
	</StackVertical>
)`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => (
	<StackVertical gap="M" justify="stretch" align="stretch">
		<Form.File name="file" label="File error" hasError description="This field is required" />
		<Form.File
			name="file"
			label="File filled error"
			files={['filename.xlsx']}
			hasError
			description="File extension should be .pdf"
		/>
		<Form.File
			name="file"
			multiple
			label="File multiple error"
			hasError
			description="This field is required"
		/>
		<Form.File
			name="file"
			multiple
			label="File multiple filled error"
			files={['filename.xlsx', 'filename2.xlsx']}
			hasError
			description="3 files are necessary"
		/>
	</StackVertical>
)`,...r.parameters?.docs?.source}}};const x=Object.freeze(Object.defineProperty({__proto__:null,File:i,FileError:r,FileMultiple:t,__namedExportsOrder:n,default:s},Symbol.toStringTag,{value:"Module"}));export{i as F,x as S,t as a,r as b};
