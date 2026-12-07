import{j as t}from"./index-DvCtA7I8.js";import{r as h}from"./iframe-P__SIxdb.js";import{O as a,l as b}from"./DialogBackdrop-CvRy8J7i.js";import{S as m,a as T}from"./Skeleton-CclxYZMl.js";import"./useCopyToClipboard-ByuITsm8.js";import"./index-BEN4q5of.js";import"./TalendDesignTokens-JgHEBmOa.js";const p={component:a,title:"Navigation/Tabs"},e=()=>t.jsxs(m,{gap:"M",justify:"spaceBetween",children:[t.jsxs(T,{gap:"S",align:"center",children:[t.jsx("h2",{children:"Default"}),t.jsxs(a.Container,{defaultActiveKey:"profile",children:[t.jsxs(a.List,{children:[t.jsx(a.Tab,{"aria-controls":"home",title:"Home"}),t.jsx(a.Tab,{"aria-controls":"profile",title:"Profile"}),t.jsx(a.Tab,{"aria-controls":"contact",title:"Contact",disabled:!0})]}),t.jsx(a.Panel,{id:"home",children:"Tab content for Home"}),t.jsx(a.Panel,{id:"profile",children:"Tab content for Profile"}),t.jsx(a.Panel,{id:"contact",children:"Tab content for Contact"})]})]}),t.jsxs(T,{gap:"S",align:"center",children:[t.jsx("h2",{children:"Large"}),t.jsxs(a.Container,{size:"L",defaultActiveKey:"profile",children:[t.jsxs(a.List,{children:[t.jsx(a.Tab,{"aria-controls":"home",title:"Home"}),t.jsx(a.Tab,{"aria-controls":"profile",title:"Profile"}),t.jsx(a.Tab,{"aria-controls":"contact",title:"Contact",disabled:!0})]}),t.jsx(a.Panel,{id:"home",children:"Tab content for Home"}),t.jsx(a.Panel,{id:"profile",children:"Tab content for Profile"}),t.jsx(a.Panel,{id:"contact",children:"Tab content for Contact"})]})]})]}),n=()=>t.jsx(a,{tabs:[{tabTitle:{icon:"user",title:"User",error:!0},tabContent:t.jsx("h2",{children:"Users tab content"})},{tabTitle:{icon:"calendar",title:"Calendar"},tabContent:t.jsx("h2",{children:"Calendar tab content"})}]}),r=()=>t.jsxs(a.Container,{defaultActiveKey:"profile",children:[t.jsxs(a.List,{children:[t.jsx(a.Tab,{"aria-controls":"user",title:"User",icon:"user"}),t.jsx(a.Tab,{"aria-controls":"calendar",title:"Calendar",icon:"calendar"}),t.jsx(a.Tab,{"aria-controls":"favorite",title:"Favorite",icon:"star",disabled:!0})]}),t.jsx(a.Panel,{id:"user",children:"Users tab content"}),t.jsx(a.Panel,{id:"calendar",children:"Calendar tab content"}),t.jsx(a.Panel,{id:"favorite",children:"Favorite tab content"})]}),o=()=>t.jsxs(a.Container,{defaultActiveKey:"profile",children:[t.jsxs(a.List,{children:[t.jsx(a.Tab,{"aria-controls":"user",title:"User",icon:"user",tag:13}),t.jsx(a.Tab,{"aria-controls":"calendar",title:"Calendar",icon:"calendar",tag:54}),t.jsx(a.Tab,{"aria-controls":"favorite",title:"Favorite",icon:"star",tag:"999+",tooltip:"1534 Favorite items"})]}),t.jsx(a.Panel,{id:"user",children:"Users tab content"}),t.jsx(a.Panel,{id:"calendar",children:"Calendar tab content"}),t.jsx(a.Panel,{id:"favorite",children:"Favorite tab content"})]}),s=()=>t.jsxs(a.Container,{defaultActiveKey:"user",children:[t.jsxs(a.List,{children:[t.jsx(a.Tab,{"aria-controls":"user",title:"User",icon:"user",tag:13}),t.jsx(a.Tab,{"aria-controls":"notification",title:"A much too long title that will trigger the overflow limit",icon:"information-stroke",tag:"999+",tooltip:"1239 notifications - A much too long title that will trigger the overflow limit"})]}),t.jsx(a.Panel,{id:"user",children:"Users tab content"}),t.jsx(a.Panel,{id:"notification",children:t.jsx("h2",{children:"About tab content"})})]}),i=()=>{const[d,u]=h.useState("home");return t.jsxs(a.Container,{activeKey:d,onSelect:(j,f)=>u(f),children:[t.jsxs(a.List,{children:[t.jsx(a.Tab,{"aria-controls":"home",title:"Home"}),t.jsx(a.Tab,{"aria-controls":"profile",title:"Profile"}),t.jsx(a.Tab,{"aria-controls":"contact",title:"Contact",disabled:!0})]}),t.jsx(a.Panel,{id:"home",children:"Tab content for Home"}),t.jsx(a.Panel,{id:"profile",children:"Tab content for Profile"}),t.jsx(a.Panel,{id:"contact",children:"Tab content for Contact"})]})},l=()=>t.jsxs(a.Container,{defaultActiveKey:"profile",children:[t.jsxs(a.List,{children:[t.jsx(a.Tab,{"aria-controls":"user",title:"User",icon:"user",tag:13,statusDot:b.beta}),t.jsx(a.Tab,{"aria-controls":"calendar",title:"Calendar",icon:"calendar",tag:54,statusDot:b.information}),t.jsx(a.Tab,{"aria-controls":"favorite",title:"Favorite",icon:"star",tag:"999+",tooltip:"1534 Favorite items",statusDot:b.success})]}),t.jsx(a.Panel,{id:"user",children:"Users tab content"}),t.jsx(a.Panel,{id:"calendar",children:"Calendar tab content"}),t.jsx(a.Panel,{id:"favorite",children:"Favorite tab content"})]}),c=()=>t.jsx(a,{tabs:[{tabTitle:"Tabs 1",tabContent:t.jsx(t.Fragment,{children:"Tab 1"})},{tabTitle:{title:"Tabs 2"},tabContent:t.jsx(t.Fragment,{children:"Tab 2"})},{tabTitle:{title:"Tabs 3",icon:"user",tag:"999+",tooltip:"1534 Favorite"},tabContent:t.jsx(t.Fragment,{children:"Tab 3"})}]}),P=["Styles","TabsWithError","TabsWithIcon","TabsWithTag","TabsWithLongTitles","TabStandaloneControlled","TabsWithStatusDot","TabAPI"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => (
	<StackHorizontal gap="M" justify="spaceBetween">
		<StackVertical gap="S" align="center">
			<h2>Default</h2>
			<Tabs.Container defaultActiveKey="profile">
				<Tabs.List>
					<Tabs.Tab aria-controls="home" title="Home" />
					<Tabs.Tab aria-controls="profile" title="Profile" />
					<Tabs.Tab aria-controls="contact" title="Contact" disabled />
				</Tabs.List>
				<Tabs.Panel id="home">Tab content for Home</Tabs.Panel>
				<Tabs.Panel id="profile">Tab content for Profile</Tabs.Panel>
				<Tabs.Panel id="contact">Tab content for Contact</Tabs.Panel>
			</Tabs.Container>
		</StackVertical>
		<StackVertical gap="S" align="center">
			<h2>Large</h2>
			<Tabs.Container size="L" defaultActiveKey="profile">
				<Tabs.List>
					<Tabs.Tab aria-controls="home" title="Home" />
					<Tabs.Tab aria-controls="profile" title="Profile" />
					<Tabs.Tab aria-controls="contact" title="Contact" disabled />
				</Tabs.List>
				<Tabs.Panel id="home">Tab content for Home</Tabs.Panel>
				<Tabs.Panel id="profile">Tab content for Profile</Tabs.Panel>
				<Tabs.Panel id="contact">Tab content for Contact</Tabs.Panel>
			</Tabs.Container>
		</StackVertical>
	</StackHorizontal>
)`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => (
	<Tabs
		tabs={[
			{
				tabTitle: {
					icon: 'user',
					title: 'User',
					error: true,
				},
				tabContent: <h2>Users tab content</h2>,
			},
			{
				tabTitle: {
					icon: 'calendar',
					title: 'Calendar',
				},
				tabContent: <h2>Calendar tab content</h2>,
			},
		]}
	/>
)`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => (
	<Tabs.Container defaultActiveKey="profile">
		<Tabs.List>
			<Tabs.Tab aria-controls="user" title="User" icon="user" />
			<Tabs.Tab aria-controls="calendar" title="Calendar" icon="calendar" />
			<Tabs.Tab aria-controls="favorite" title="Favorite" icon="star" disabled />
		</Tabs.List>
		<Tabs.Panel id="user">Users tab content</Tabs.Panel>
		<Tabs.Panel id="calendar">Calendar tab content</Tabs.Panel>
		<Tabs.Panel id="favorite">Favorite tab content</Tabs.Panel>
	</Tabs.Container>
)`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => (
	<Tabs.Container defaultActiveKey="profile">
		<Tabs.List>
			<Tabs.Tab aria-controls="user" title="User" icon="user" tag={13} />
			<Tabs.Tab aria-controls="calendar" title="Calendar" icon="calendar" tag={54} />
			<Tabs.Tab
				aria-controls="favorite"
				title="Favorite"
				icon="star"
				tag="999+"
				tooltip="1534 Favorite items"
			/>
		</Tabs.List>
		<Tabs.Panel id="user">Users tab content</Tabs.Panel>
		<Tabs.Panel id="calendar">Calendar tab content</Tabs.Panel>
		<Tabs.Panel id="favorite">Favorite tab content</Tabs.Panel>
	</Tabs.Container>
)`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => (
	<Tabs.Container defaultActiveKey="user">
		<Tabs.List>
			<Tabs.Tab aria-controls="user" title="User" icon="user" tag={13} />
			<Tabs.Tab
				aria-controls="notification"
				title="A much too long title that will trigger the overflow limit"
				icon="information-stroke"
				tag="999+"
				tooltip="1239 notifications - A much too long title that will trigger the overflow limit"
			/>
		</Tabs.List>
		<Tabs.Panel id="user">Users tab content</Tabs.Panel>
		<Tabs.Panel id="notification">
			<h2>About tab content</h2>
		</Tabs.Panel>
	</Tabs.Container>
)`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`() => {
	const [key, setKey] = useState<string>('home');
	return (
		<Tabs.Container activeKey={key} onSelect={(e, k) => setKey(k)}>
			<Tabs.List>
				<Tabs.Tab aria-controls="home" title="Home" />
				<Tabs.Tab aria-controls="profile" title="Profile" />
				<Tabs.Tab aria-controls="contact" title="Contact" disabled />
			</Tabs.List>
			<Tabs.Panel id="home">Tab content for Home</Tabs.Panel>
			<Tabs.Panel id="profile">Tab content for Profile</Tabs.Panel>
			<Tabs.Panel id="contact">Tab content for Contact</Tabs.Panel>
		</Tabs.Container>
	);
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
	return (
		<Tabs.Container defaultActiveKey="profile">
			<Tabs.List>
				<Tabs.Tab
					aria-controls="user"
					title="User"
					icon="user"
					tag={13}
					statusDot={StatusDotVariants.beta}
				/>
				<Tabs.Tab
					aria-controls="calendar"
					title="Calendar"
					icon="calendar"
					tag={54}
					statusDot={StatusDotVariants.information}
				/>
				<Tabs.Tab
					aria-controls="favorite"
					title="Favorite"
					icon="star"
					tag="999+"
					tooltip="1534 Favorite items"
					statusDot={StatusDotVariants.success}
				/>
			</Tabs.List>
			<Tabs.Panel id="user">Users tab content</Tabs.Panel>
			<Tabs.Panel id="calendar">Calendar tab content</Tabs.Panel>
			<Tabs.Panel id="favorite">Favorite tab content</Tabs.Panel>
		</Tabs.Container>
	);
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => (
	<Tabs
		tabs={[
			{
				tabTitle: 'Tabs 1',
				tabContent: <>Tab 1</>,
			},
			{
				tabTitle: {
					title: 'Tabs 2',
				},
				tabContent: <>Tab 2</>,
			},
			{
				tabTitle: {
					title: 'Tabs 3',
					icon: 'user',
					tag: '999+',
					tooltip: '1534 Favorite',
				},
				tabContent: <>Tab 3</>,
			},
		]}
	/>
)`,...c.parameters?.docs?.source}}};const F=Object.freeze(Object.defineProperty({__proto__:null,Styles:e,TabAPI:c,TabStandaloneControlled:i,TabsWithError:n,TabsWithIcon:r,TabsWithLongTitles:s,TabsWithStatusDot:l,TabsWithTag:o,__namedExportsOrder:P,default:p},Symbol.toStringTag,{value:"Module"}));export{F as S,r as T,e as a,o as b,s as c,i as d};
