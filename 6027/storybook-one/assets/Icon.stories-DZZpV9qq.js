import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{t}from"./react-Cps8OmUa.js";import{t as n}from"./jsx-runtime-_chWXb8c.js";import{n as r,r as i,t as a}from"./info-BbeTBlKS.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{o=t(),i(),s=n(),c={XS:8,S:12,M:16,L:24},l=e=>c[e],[...Array.from(new Set(Object.values(r)))].sort((e,t)=>l(t)-l(e)),[...Array.from(new Set(Object.keys(r).map(e=>e.split(`:`)[0])))].sort(),o.createContext({query:``,setQuery:e=>{}}),u=o.createContext({size:``,setSize:e=>{},filter:``,setFilter:e=>{}}),d=o.createContext({color:``,setColor:e=>{}}),f=({name:e,size:t})=>{let n=o.useContext(d),r=o.useContext(u),i={display:`flex`,alignItems:`center`,justifyContent:`center`,color:`initial`},a={width:`auto`,height:`auto`},c=``;if(n.color&&(i.color=n.color),r.size){let{size:e}=r;a.width=e,a.height=e}if(r.filter&&(c=r.filter),t){let e=l(t).toString();a.width=e,a.height=e}if(!e)return null;let f=t?e.split(`:`)[0]+`:`+t:e;return s.jsx(`div`,{className:c,style:i,children:s.jsx(`svg`,{style:a,shapeRendering:`geometricPrecision`,children:s.jsx(`use`,{xlinkHref:`#`+f})})})},p=()=>s.jsx(`style`,{children:`
			svg {
				max-width: 1.5rem;
				max-height: 1.5rem;
			}
			svg path {
				shape-rendering: geometricPrecision;
			}
			.colormapping > svg {
				filter: url(#colormapping);
			}
			.grayscale > svg {
				filter: url(#talend-grayscale);
			}
			.colormapping:hover > svg,
			.grayscale:hover > svg {
				filter: none;
			}
		`}),f.displayName=`Icon`})))()}var h,g,_,v,y;function b(){return(b=e((()=>{i(),m(),h=n(),g={title:`Icons/Icon`,component:f},_={args:{name:`talend-box`},argTypes:{name:{options:Object.keys(a),control:{type:`select`}}}},v=e=>{let t=Object.keys(a);return h.jsxs(`div`,{children:[h.jsx(p,{}),h.jsx(`div`,{style:{display:`flex`,flexWrap:`wrap`},children:t.map(e=>h.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,margin:`0.625rem`},children:[h.jsx(f,{name:e}),h.jsx(`span`,{style:{fontSize:`1.25rem`},children:e})]},e))})]})},v.parameters={chromatic:{disableSnapshot:!0}},y=[`Usage`,`All`]})))()}b();export{v as All,_ as Usage,y as __namedExportsOrder,g as default};