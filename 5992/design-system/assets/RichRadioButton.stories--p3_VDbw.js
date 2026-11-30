import{j as t}from"./index-DvCtA7I8.js";import{G as A}from"./DialogBackdrop-CvRy8J7i.js";import{a as P,S as q,H as y,a0 as D,a1 as _}from"./Skeleton-CclxYZMl.js";import"./iframe-P__SIxdb.js";import{s as O}from"./useCopyToClipboard-ByuITsm8.js";import"./index-BEN4q5of.js";import"./TalendDesignTokens-JgHEBmOa.js";const m={"rich-radio-button":"_rich-radio-button_108ms_1","rich-radio-button__icon":"_rich-radio-button__icon_108ms_21","rich-radio-button__illustration":"_rich-radio-button__illustration_108ms_27","rich-radio-button__logo":"_rich-radio-button__logo_108ms_28","rich-radio-button__wrapper":"_rich-radio-button__wrapper_108ms_32","rich-radio-button__input":"_rich-radio-button__input_108ms_46"};function w({asset:i}){return i?.illustration?t.jsx("span",{className:m["rich-radio-button__illustration"],children:t.jsx(i.illustration,{})}):i?.logo?t.jsx(y,{name:i.logo,className:m["rich-radio-button__logo"]}):i?.name?t.jsx("span",{className:m["rich-radio-button__icon"],children:D({...O(i,["iconSrc","size","children","style"]),iconSrc:i.name||"",size:"L"})}):null}const a=({dataFeature:i,description:B,asset:b,id:f,isChecked:C=!1,isDisabled:W=!1,isReadOnly:I=!1,name:S,onChange:v,tags:k,title:L,"data-testid":j,"data-test":x})=>t.jsxs("label",{className:m["rich-radio-button__wrapper"],children:[t.jsx("input",{className:m["rich-radio-button__input"],type:"radio",id:f,name:S,disabled:W,readOnly:I,checked:C,"data-feature":i,"data-testid":j,"data-test":x,onChange:()=>v(f),"data-checked":C,onKeyDown:e=>{e.key==="Enter"&&(e.preventDefault(),v(f))}}),t.jsx("span",{className:m["rich-radio-button"],children:t.jsxs(P,{as:"span",gap:"XS",children:[t.jsx(w,{asset:b}),t.jsx("h4",{children:L}),B&&t.jsx("p",{children:B}),k&&t.jsx(q,{as:"span",gap:"XS",wrap:"wrap",children:k.map(e=>t.jsx(A,{variant:e.variant,children:e.name},e.name))})]})})]}),N={component:a,title:"Form/RichRadioButton"},u=()=>t.jsx(a,{description:`Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
	Porro nihil delectus quaerat repellat saepe officiis id aut. 
	Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?`,id:"richRadioButton",name:"richRadioButton",onChange:()=>{},title:"This is a title"}),p=()=>t.jsx(a,{description:`Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?`,id:"richRadioButtonWithTags",name:"richRadioButtonWithTags",onChange:()=>{},tags:[{name:"Tag 1"},{name:"Tag 2",variant:"information"},{name:"Tag 3",variant:"information"}],title:"This is a title"}),h=()=>t.jsx(a,{asset:{name:"user"},description:`Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?`,id:"richRadioButtonWithTagsAndIcon",name:"richRadioButtonWithTagsAndIcon",onChange:()=>{},title:"This is a title",tags:[{name:"Tag 1"},{name:"Tag 2",variant:"information"},{name:"Tag 3",variant:"information"}]}),g=()=>t.jsx(a,{asset:{illustration:_.IconDefault},description:`Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?`,id:"richRadioButtonWithTagsAndIllustration",name:"richRadioButtonWithTagsAndIllustration",onChange:()=>{},title:"This is a title",tags:[{name:"Tag 1"},{name:"Tag 2",variant:"information"},{name:"Tag 3",variant:"information"}]}),R=()=>t.jsx(a,{asset:{name:"user"},description:`Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?`,id:"richRadioButtonDisabled",isDisabled:!0,name:"richRadioButtonDisabled",onChange:()=>{},title:"This is a title",tags:[{name:"Tag 1"},{name:"Tag 2",variant:"information"},{name:"Tag 3",variant:"information"}]}),T=()=>t.jsx(a,{asset:{name:"user"},description:`Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?`,id:"richRadioButtonReadOnly",isReadOnly:!0,name:"richRadioButtonReadOnly",onChange:()=>{},title:"This is a title",tags:[{name:"Tag 1"},{name:"Tag 2",variant:"information"},{name:"Tag 3",variant:"information"}]}),n=()=>t.jsx(a,{description:`Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
	Porro nihil delectus quaerat repellat saepe officiis id aut. 
	Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?`,id:"checkedRichRadioButton",isChecked:!0,name:"checkedRichRadioButton",onChange:()=>{},title:"This is a title"});n.parameters={chromatic:{disableSnapshot:!0}};const o=()=>t.jsx(a,{description:`Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?`,id:"checkedRichRadioButtonWithTags",isChecked:!0,name:"checkedRichRadioButtonWithTags",onChange:()=>{},tags:[{name:"Tag 1"},{name:"Tag 2",variant:"information"},{name:"Tag 3",variant:"information"}],title:"This is a title"});o.parameters={chromatic:{disableSnapshot:!0}};const s=()=>t.jsx(a,{asset:{name:"user"},description:`Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?`,id:"checkedRichRadioButtonWithTagsAndIcon",isChecked:!0,name:"checkedRichRadioButtonWithTagsAndIcon",onChange:()=>{},title:"This is a title",tags:[{name:"Tag 1"},{name:"Tag 2",variant:"information"},{name:"Tag 3",variant:"information"}]});s.parameters={chromatic:{disableSnapshot:!0}};const r=()=>t.jsx(a,{asset:{illustration:_.IconDefault},description:`Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?`,id:"checkedRichRadioButtonWithTagsAndIllustration",isChecked:!0,name:"checkedRichRadioButtonWithTagsAndIllustration",onChange:()=>{},title:"This is a title",tags:[{name:"Tag 1"},{name:"Tag 2",variant:"information"},{name:"Tag 3",variant:"information"}]});r.parameters={chromatic:{disableSnapshot:!0}};const c=()=>t.jsx(a,{asset:{logo:"talend-snowflake"},description:`Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?`,id:"checkedRichRadioButtonWithTagsAndLogo",isChecked:!0,name:"checkedRichRadioButtonWithTagsAndLogo",onChange:()=>{},title:"This is a snowflake title",tags:[{name:"Tag 1"},{name:"Tag 2",variant:"information"},{name:"Tag 3",variant:"information"}]});c.parameters={chromatic:{disableSnapshot:!0}};const d=()=>t.jsx(a,{asset:{name:"user"},description:`Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?`,id:"checkedRichRadioButtonDisabled",isDisabled:!0,isChecked:!0,name:"checkedRichRadioButtonDisabled",onChange:()=>{},title:"This is a title",tags:[{name:"Tag 1"},{name:"Tag 2",variant:"information"},{name:"Tag 3",variant:"information"}]});d.parameters={chromatic:{disableSnapshot:!0}};const l=()=>t.jsx(a,{asset:{name:"user"},description:`Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?`,id:"checkedRichRadioButtonReadOnly",isReadOnly:!0,isChecked:!0,name:"checkedRichRadioButtonReadOnly",onChange:()=>{},title:"This is a title",tags:[{name:"Tag 1"},{name:"Tag 2",variant:"information"},{name:"Tag 3",variant:"information"}]});l.parameters={chromatic:{disableSnapshot:!0}};const z=["DefaultStory","RichRadioButtonWithTags","RichRadioButtonWithTagsAndIcon","RichRadioButtonWithTagsAndIllustration","RichRadioButtonDisabled","RichRadioButtonReadOnly","CheckedRichRadioButton","CheckedRichRadioButtonWithTags","CheckedRichRadioButtonWithTagsAndIcon","CheckedRichRadioButtonWithTagsAndIllustration","CheckedRichRadioButtonWithTagsAndLogo","CheckedRichRadioButtonDisabled","CheckedRichRadioButtonReadOnly"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => (
	<RichRadioButton
		description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
	Porro nihil delectus quaerat repellat saepe officiis id aut. 
	Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?"
		id={'richRadioButton'}
		name={'richRadioButton'}
		onChange={() => {}}
		title="This is a title"
	/>
)`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => (
	<RichRadioButton
		description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?"
		id={'richRadioButtonWithTags'}
		name={'richRadioButtonWithTags'}
		onChange={() => {}}
		tags={[
			{
				name: 'Tag 1',
			},
			{
				name: 'Tag 2',
				variant: 'information',
			},
			{
				name: 'Tag 3',
				variant: 'information',
			},
		]}
		title="This is a title"
	/>
)`,...p.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => (
	<RichRadioButton
		asset={{
			name: 'user',
		}}
		description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?"
		id={'richRadioButtonWithTagsAndIcon'}
		name={'richRadioButtonWithTagsAndIcon'}
		onChange={() => {}}
		title="This is a title"
		tags={[
			{
				name: 'Tag 1',
			},
			{
				name: 'Tag 2',
				variant: 'information',
			},
			{
				name: 'Tag 3',
				variant: 'information',
			},
		]}
	/>
)`,...h.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => (
	<RichRadioButton
		asset={{
			illustration: Illustration.IconDefault,
		}}
		description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?"
		id={'richRadioButtonWithTagsAndIllustration'}
		name={'richRadioButtonWithTagsAndIllustration'}
		onChange={() => {}}
		title="This is a title"
		tags={[
			{
				name: 'Tag 1',
			},
			{
				name: 'Tag 2',
				variant: 'information',
			},
			{
				name: 'Tag 3',
				variant: 'information',
			},
		]}
	/>
)`,...g.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`() => (
	<RichRadioButton
		asset={{
			name: 'user',
		}}
		description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?"
		id={'richRadioButtonDisabled'}
		isDisabled={true}
		name={'richRadioButtonDisabled'}
		onChange={() => {}}
		title="This is a title"
		tags={[
			{
				name: 'Tag 1',
			},
			{
				name: 'Tag 2',
				variant: 'information',
			},
			{
				name: 'Tag 3',
				variant: 'information',
			},
		]}
	/>
)`,...R.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`() => (
	<RichRadioButton
		asset={{
			name: 'user',
		}}
		description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?"
		id={'richRadioButtonReadOnly'}
		isReadOnly={true}
		name={'richRadioButtonReadOnly'}
		onChange={() => {}}
		title="This is a title"
		tags={[
			{
				name: 'Tag 1',
			},
			{
				name: 'Tag 2',
				variant: 'information',
			},
			{
				name: 'Tag 3',
				variant: 'information',
			},
		]}
	/>
)`,...T.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => (
	<RichRadioButton
		description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
	Porro nihil delectus quaerat repellat saepe officiis id aut. 
	Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?"
		id={'checkedRichRadioButton'}
		isChecked={true}
		name={'checkedRichRadioButton'}
		onChange={() => {}}
		title="This is a title"
	/>
)`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => (
	<RichRadioButton
		description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?"
		id={'checkedRichRadioButtonWithTags'}
		isChecked={true}
		name={'checkedRichRadioButtonWithTags'}
		onChange={() => {}}
		tags={[
			{
				name: 'Tag 1',
			},
			{
				name: 'Tag 2',
				variant: 'information',
			},
			{
				name: 'Tag 3',
				variant: 'information',
			},
		]}
		title="This is a title"
	/>
)`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => (
	<RichRadioButton
		asset={{
			name: 'user',
		}}
		description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?"
		id={'checkedRichRadioButtonWithTagsAndIcon'}
		isChecked={true}
		name={'checkedRichRadioButtonWithTagsAndIcon'}
		onChange={() => {}}
		title="This is a title"
		tags={[
			{
				name: 'Tag 1',
			},
			{
				name: 'Tag 2',
				variant: 'information',
			},
			{
				name: 'Tag 3',
				variant: 'information',
			},
		]}
	/>
)`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => (
	<RichRadioButton
		asset={{
			illustration: Illustration.IconDefault,
		}}
		description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?"
		id={'checkedRichRadioButtonWithTagsAndIllustration'}
		isChecked={true}
		name={'checkedRichRadioButtonWithTagsAndIllustration'}
		onChange={() => {}}
		title="This is a title"
		tags={[
			{
				name: 'Tag 1',
			},
			{
				name: 'Tag 2',
				variant: 'information',
			},
			{
				name: 'Tag 3',
				variant: 'information',
			},
		]}
	/>
)`,...r.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => (
	<RichRadioButton
		asset={{
			logo: 'talend-snowflake',
		}}
		description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?"
		id={'checkedRichRadioButtonWithTagsAndLogo'}
		isChecked={true}
		name={'checkedRichRadioButtonWithTagsAndLogo'}
		onChange={() => {}}
		title="This is a snowflake title"
		tags={[
			{
				name: 'Tag 1',
			},
			{
				name: 'Tag 2',
				variant: 'information',
			},
			{
				name: 'Tag 3',
				variant: 'information',
			},
		]}
	/>
)`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`() => (
	<RichRadioButton
		asset={{
			name: 'user',
		}}
		description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?"
		id={'checkedRichRadioButtonDisabled'}
		isDisabled={true}
		isChecked={true}
		name={'checkedRichRadioButtonDisabled'}
		onChange={() => {}}
		title="This is a title"
		tags={[
			{
				name: 'Tag 1',
			},
			{
				name: 'Tag 2',
				variant: 'information',
			},
			{
				name: 'Tag 3',
				variant: 'information',
			},
		]}
	/>
)`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => (
	<RichRadioButton
		asset={{
			name: 'user',
		}}
		description="Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
		Porro nihil delectus quaerat repellat saepe officiis id aut. 
		Culpa iste molestias optio nihil placeat magnam, odio modi earum est voluptas saepe?"
		id={'checkedRichRadioButtonReadOnly'}
		isReadOnly={true}
		isChecked={true}
		name={'checkedRichRadioButtonReadOnly'}
		onChange={() => {}}
		title="This is a title"
		tags={[
			{
				name: 'Tag 1',
			},
			{
				name: 'Tag 2',
				variant: 'information',
			},
			{
				name: 'Tag 3',
				variant: 'information',
			},
		]}
	/>
)`,...l.parameters?.docs?.source}}};const V=Object.freeze(Object.defineProperty({__proto__:null,CheckedRichRadioButton:n,CheckedRichRadioButtonDisabled:d,CheckedRichRadioButtonReadOnly:l,CheckedRichRadioButtonWithTags:o,CheckedRichRadioButtonWithTagsAndIcon:s,CheckedRichRadioButtonWithTagsAndIllustration:r,CheckedRichRadioButtonWithTagsAndLogo:c,DefaultStory:u,RichRadioButtonDisabled:R,RichRadioButtonReadOnly:T,RichRadioButtonWithTags:p,RichRadioButtonWithTagsAndIcon:h,RichRadioButtonWithTagsAndIllustration:g,__namedExportsOrder:z,default:N},Symbol.toStringTag,{value:"Module"}));export{n as C,u as D,p as R,V as S,h as a,g as b,R as c,T as d,o as e,s as f,r as g,c as h,d as i,l as j};
