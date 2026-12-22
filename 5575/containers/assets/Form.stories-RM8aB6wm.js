import{n as e,s as t}from"./rolldown-runtime-DJdMvP4l.js";import{a as n,o as r}from"./iframe-B-m8rxnd.js";import{r as i}from"./client-D6ttafNp.js";import{Tn as a,Xi as o,Yi as s,_a as c,kn as l,ma as u,wn as d}from"./Icon-CK4AYMmi.js";var f,p,m,h,g,_,v;function y(){return(y=e((()=>{f=i(),p=t(s()),c(),a(),n(),m=t(d()),h=o(),g=()=>null,{}.FORM_MOZ&&(g=r.deprecated.templates.ArrayFieldTemplate),_=new u({}),v=class extends f.Component{static displayName=`Container(Form)`;static propTypes={...l.propTypes,formId:p.default.string.isRequired,data:p.default.oneOfType([p.default.func,p.default.object])};static defaultProps={data:{}};static getFormData(e,t){return e.cmf.components.getIn([`Container(Form)`,t,`data`],new u)}static getDerivedStateFromProps(e,t){return t?!e.state&&e.formId!==t.formId?(e.deleteState(),null):e.data===t.data?null:{data:e.data}:(e.initState(),null)}constructor(e){super(e),this.state=_.toJS(),this.formActions=this.formActions.bind(this),this.onChange=this.onChange.bind(this),this.onSubmit=this.onSubmit.bind(this),this.onErrors=this.onErrors.bind(this),this.jsonSchema=this.jsonSchema.bind(this),this.uiSchema=this.uiSchema.bind(this),this.data=this.data.bind(this)}componentDidUpdate(e,t){t.data!==this.state.data&&this.props.setState({data:this.state.data})}onChange(e,t){this.props.setState({data:t.formData,dirty:!0}),this.props.onChange&&this.props.onChange(t)}onErrors(e,t){this.props.setState({errors:t}),this.props.onErrors&&this.props.onErrors(e,t)}onSubmit(e,t){this.props.onSubmit&&this.props.onSubmit(t),this.props.onSubmitActionCreator&&this.props.dispatchActionCreator(this.props.onSubmitActionCreator,null,{props:this.props,formData:t})}jsonSchema(){let e=(this.props.state||_).toJS();return typeof this.props.jsonSchema==`function`?this.props.jsonSchema(e.data):this.props.jsonSchema}uiSchema(){let e=(this.props.state||_).toJS();return typeof this.props.uiSchema==`function`?this.props.uiSchema(e.data):this.props.uiSchema}data(){let e=(this.props.state||_).toJS();return typeof this.props.data==`function`?this.props.data(e.data):{...this.props.data,...e.data}}errors(){let e=(this.props.state||_).toJS();return typeof this.props.errors==`function`?this.props.errors(e.errors):{...this.props.errors,...e.errors}}formActions(){if(typeof this.props.actions==`function`){let e=(this.props.state||_).toJS();return this.props.actions(e.data||this.props.data)}return this.props.actions}render(){let e=(this.props.state||_).toJS(),t={data:{jsonSchema:this.jsonSchema(),uiSchema:this.uiSchema(),properties:this.data(),errors:this.errors()},className:(0,m.default)(`tc-form`,`rjsf`,this.props.className,{dirty:e.dirty,pristine:!e.dirty}),ArrayFieldTemplate:this.props.ArrayFieldTemplate||g,actions:this.formActions(),fields:this.props.fields,onChange:this.onChange,onTrigger:this.props.onTrigger,onSubmit:this.onSubmit,onErrors:this.onErrors,customFormats:this.props.customFormats,customValidation:this.props.customValidation,buttonBlockClass:this.props.buttonBlockClass,children:this.props.children,uiform:this.props.uiform,language:this.props.language,widgets:this.props.widgets,getComponent:this.props.getComponent,loading:this.props.loading,...this.props.formProps};return h.jsx(r,{...t,children:this.props.children})}}})))()}var b;function x(){return(x=e((()=>{a(),y(),b=l({defaultState:_,componentId(e){return e.formId},omitCMFProps:!0,withComponentRegistry:!0,withDispatch:!0,withDispatchActionCreator:!0,withComponentId:!0})(v)})))()}var S;function C(){return(C=e((()=>{x(),S=b})))()}function w(){return E.jsx(O,{})}var T,E,D,O,k,A;function j(){return(j=e((()=>{T=i(),C(),E=o(),D=`{
	"jsonSchema": {
	  "title": "A registration form",
	  "description": "A simple form example.",
	  "type": "object",
	  "required": [
		"firstName",
		"lastName"
	  ],
	  "properties": {
		"firstName": { "type": "string" },
		"lastName": { "type": "string" },
		"age": { "type": "integer" },
		"bio": { "type": "string" },
		"password": { "type": "string",  "minLength": 3 },
		"enum": {  "type": "string", "enum": ["1", "two", "three"] }
	  }
	},
	"uiSchema": [
	  { "key": "firstName", "title": "First name", "autofocus": true },
	  { "key": "age", "title": "Age" },
	  { "key": "bio", "title": "Bio", "widget": "textarea" },
	  { "key": "password", "title": "Password", "type": "password", "description": "Hint: Make it strong!" }
	],
	"data": {
	  "firstName": "Chuck",
	  "lastName": "Norris",
	  "age": 75,
	  "bio": "Roundhouse kicking asses since 1940",
	  "password": "noneed"
	}
  }
`,O=class extends T.Component{constructor(e){super(e),this.state={schema:D},this.onChange=this.onChange.bind(this)}onChange(e){this.setState({schema:e.target.value})}render(){return E.jsxs(`div`,{className:`container`,children:[E.jsx(`div`,{className:`col-md-6`,children:E.jsx(S,{...JSON.parse(this.state.schema)})}),E.jsxs(`div`,{className:`col-md-6`,children:[E.jsx(`h2`,{children:`Schema`}),E.jsx(`textarea`,{rows:`20`,onChange:this.onChange,value:this.state.schema})]})]})}},k={title:`Form`},A=[`Default`]})))()}j();export{w as Default,A as __namedExportsOrder,k as default};