import{n as e,r as t}from"./rolldown-runtime-CRPlNszT.js";import{h as n}from"./iframe-D5Diij7_.js";import{t as r}from"./jsx-runtime-L4tNkU3j.js";import{T as i,o as a,t as o,w as s}from"./src-C34gmjWH.js";import{Gt as c,Ut as l}from"./Enumeration-OpkEQApV.js";var u=t({Styles:()=>m,TabAPI:()=>x,TabStandaloneControlled:()=>y,TabsWithError:()=>h,TabsWithIcon:()=>g,TabsWithLongTitles:()=>v,TabsWithStatusDot:()=>b,TabsWithTag:()=>_,__namedExportsOrder:()=>S,default:()=>p}),d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{d=n(),o(),s(),f=r(),p={component:a,title:`Navigation/Tabs`},m=()=>f.jsxs(c,{gap:`M`,justify:`spaceBetween`,children:[f.jsxs(l,{gap:`S`,align:`center`,children:[f.jsx(`h2`,{children:`Default`}),f.jsxs(a.Container,{defaultActiveKey:`profile`,children:[f.jsxs(a.List,{children:[f.jsx(a.Tab,{"aria-controls":`home`,title:`Home`}),f.jsx(a.Tab,{"aria-controls":`profile`,title:`Profile`}),f.jsx(a.Tab,{"aria-controls":`contact`,title:`Contact`,disabled:!0})]}),f.jsx(a.Panel,{id:`home`,children:`Tab content for Home`}),f.jsx(a.Panel,{id:`profile`,children:`Tab content for Profile`}),f.jsx(a.Panel,{id:`contact`,children:`Tab content for Contact`})]})]}),f.jsxs(l,{gap:`S`,align:`center`,children:[f.jsx(`h2`,{children:`Large`}),f.jsxs(a.Container,{size:`L`,defaultActiveKey:`profile`,children:[f.jsxs(a.List,{children:[f.jsx(a.Tab,{"aria-controls":`home`,title:`Home`}),f.jsx(a.Tab,{"aria-controls":`profile`,title:`Profile`}),f.jsx(a.Tab,{"aria-controls":`contact`,title:`Contact`,disabled:!0})]}),f.jsx(a.Panel,{id:`home`,children:`Tab content for Home`}),f.jsx(a.Panel,{id:`profile`,children:`Tab content for Profile`}),f.jsx(a.Panel,{id:`contact`,children:`Tab content for Contact`})]})]})]}),h=()=>f.jsx(a,{tabs:[{tabTitle:{icon:`user`,title:`User`,error:!0},tabContent:f.jsx(`h2`,{children:`Users tab content`})},{tabTitle:{icon:`calendar`,title:`Calendar`},tabContent:f.jsx(`h2`,{children:`Calendar tab content`})}]}),g=()=>f.jsxs(a.Container,{defaultActiveKey:`profile`,children:[f.jsxs(a.List,{children:[f.jsx(a.Tab,{"aria-controls":`user`,title:`User`,icon:`user`}),f.jsx(a.Tab,{"aria-controls":`calendar`,title:`Calendar`,icon:`calendar`}),f.jsx(a.Tab,{"aria-controls":`favorite`,title:`Favorite`,icon:`star`,disabled:!0})]}),f.jsx(a.Panel,{id:`user`,children:`Users tab content`}),f.jsx(a.Panel,{id:`calendar`,children:`Calendar tab content`}),f.jsx(a.Panel,{id:`favorite`,children:`Favorite tab content`})]}),_=()=>f.jsxs(a.Container,{defaultActiveKey:`profile`,children:[f.jsxs(a.List,{children:[f.jsx(a.Tab,{"aria-controls":`user`,title:`User`,icon:`user`,tag:13}),f.jsx(a.Tab,{"aria-controls":`calendar`,title:`Calendar`,icon:`calendar`,tag:54}),f.jsx(a.Tab,{"aria-controls":`favorite`,title:`Favorite`,icon:`star`,tag:`999+`,tooltip:`1534 Favorite items`})]}),f.jsx(a.Panel,{id:`user`,children:`Users tab content`}),f.jsx(a.Panel,{id:`calendar`,children:`Calendar tab content`}),f.jsx(a.Panel,{id:`favorite`,children:`Favorite tab content`})]}),v=()=>f.jsxs(a.Container,{defaultActiveKey:`user`,children:[f.jsxs(a.List,{children:[f.jsx(a.Tab,{"aria-controls":`user`,title:`User`,icon:`user`,tag:13}),f.jsx(a.Tab,{"aria-controls":`notification`,title:`A much too long title that will trigger the overflow limit`,icon:`information-stroke`,tag:`999+`,tooltip:`1239 notifications - A much too long title that will trigger the overflow limit`})]}),f.jsx(a.Panel,{id:`user`,children:`Users tab content`}),f.jsx(a.Panel,{id:`notification`,children:f.jsx(`h2`,{children:`About tab content`})})]}),y=()=>{let[e,t]=d.useState(`home`);return f.jsxs(a.Container,{activeKey:e,onSelect:(e,n)=>t(n),children:[f.jsxs(a.List,{children:[f.jsx(a.Tab,{"aria-controls":`home`,title:`Home`}),f.jsx(a.Tab,{"aria-controls":`profile`,title:`Profile`}),f.jsx(a.Tab,{"aria-controls":`contact`,title:`Contact`,disabled:!0})]}),f.jsx(a.Panel,{id:`home`,children:`Tab content for Home`}),f.jsx(a.Panel,{id:`profile`,children:`Tab content for Profile`}),f.jsx(a.Panel,{id:`contact`,children:`Tab content for Contact`})]})},b=()=>f.jsxs(a.Container,{defaultActiveKey:`profile`,children:[f.jsxs(a.List,{children:[f.jsx(a.Tab,{"aria-controls":`user`,title:`User`,icon:`user`,tag:13,statusDot:i.beta}),f.jsx(a.Tab,{"aria-controls":`calendar`,title:`Calendar`,icon:`calendar`,tag:54,statusDot:i.information}),f.jsx(a.Tab,{"aria-controls":`favorite`,title:`Favorite`,icon:`star`,tag:`999+`,tooltip:`1534 Favorite items`,statusDot:i.success})]}),f.jsx(a.Panel,{id:`user`,children:`Users tab content`}),f.jsx(a.Panel,{id:`calendar`,children:`Calendar tab content`}),f.jsx(a.Panel,{id:`favorite`,children:`Favorite tab content`})]}),x=()=>f.jsx(a,{tabs:[{tabTitle:`Tabs 1`,tabContent:f.jsx(f.Fragment,{children:`Tab 1`})},{tabTitle:{title:`Tabs 2`},tabContent:f.jsx(f.Fragment,{children:`Tab 2`})},{tabTitle:{title:`Tabs 3`,icon:`user`,tag:`999+`,tooltip:`1534 Favorite`},tabContent:f.jsx(f.Fragment,{children:`Tab 3`})}]}),S=[`Styles`,`TabsWithError`,`TabsWithIcon`,`TabsWithTag`,`TabsWithLongTitles`,`TabStandaloneControlled`,`TabsWithStatusDot`,`TabAPI`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => (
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
)`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => (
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
)`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`() => (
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
)`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`() => (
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
)`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => (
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
)`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`() => {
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`() => (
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
)`,...x.parameters?.docs?.source}}}})))()}export{_ as a,v as i,y as n,u as o,g as r,C as s,m as t};