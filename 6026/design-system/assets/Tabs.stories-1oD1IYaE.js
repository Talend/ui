import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-D04KOQS_.js";import{t as r}from"./jsx-runtime-DmxQi1QM.js";import{Gt as i,Ut as a}from"./Enumeration-CmKxqVSy.js";import{T as o,o as s,t as c,w as l}from"./src-DAprgrZT.js";var u=t({Styles:()=>m,TabAPI:()=>x,TabStandaloneControlled:()=>y,TabsWithError:()=>h,TabsWithIcon:()=>g,TabsWithLongTitles:()=>v,TabsWithStatusDot:()=>b,TabsWithTag:()=>_,__namedExportsOrder:()=>S,default:()=>p}),d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{d=n(),c(),l(),f=r(),p={component:s,title:`Navigation/Tabs`},m=()=>f.jsxs(i,{gap:`M`,justify:`spaceBetween`,children:[f.jsxs(a,{gap:`S`,align:`center`,children:[f.jsx(`h2`,{children:`Default`}),f.jsxs(s.Container,{defaultActiveKey:`profile`,children:[f.jsxs(s.List,{children:[f.jsx(s.Tab,{"aria-controls":`home`,title:`Home`}),f.jsx(s.Tab,{"aria-controls":`profile`,title:`Profile`}),f.jsx(s.Tab,{"aria-controls":`contact`,title:`Contact`,disabled:!0})]}),f.jsx(s.Panel,{id:`home`,children:`Tab content for Home`}),f.jsx(s.Panel,{id:`profile`,children:`Tab content for Profile`}),f.jsx(s.Panel,{id:`contact`,children:`Tab content for Contact`})]})]}),f.jsxs(a,{gap:`S`,align:`center`,children:[f.jsx(`h2`,{children:`Large`}),f.jsxs(s.Container,{size:`L`,defaultActiveKey:`profile`,children:[f.jsxs(s.List,{children:[f.jsx(s.Tab,{"aria-controls":`home`,title:`Home`}),f.jsx(s.Tab,{"aria-controls":`profile`,title:`Profile`}),f.jsx(s.Tab,{"aria-controls":`contact`,title:`Contact`,disabled:!0})]}),f.jsx(s.Panel,{id:`home`,children:`Tab content for Home`}),f.jsx(s.Panel,{id:`profile`,children:`Tab content for Profile`}),f.jsx(s.Panel,{id:`contact`,children:`Tab content for Contact`})]})]})]}),h=()=>f.jsx(s,{tabs:[{tabTitle:{icon:`user`,title:`User`,error:!0},tabContent:f.jsx(`h2`,{children:`Users tab content`})},{tabTitle:{icon:`calendar`,title:`Calendar`},tabContent:f.jsx(`h2`,{children:`Calendar tab content`})}]}),g=()=>f.jsxs(s.Container,{defaultActiveKey:`profile`,children:[f.jsxs(s.List,{children:[f.jsx(s.Tab,{"aria-controls":`user`,title:`User`,icon:`user`}),f.jsx(s.Tab,{"aria-controls":`calendar`,title:`Calendar`,icon:`calendar`}),f.jsx(s.Tab,{"aria-controls":`favorite`,title:`Favorite`,icon:`star`,disabled:!0})]}),f.jsx(s.Panel,{id:`user`,children:`Users tab content`}),f.jsx(s.Panel,{id:`calendar`,children:`Calendar tab content`}),f.jsx(s.Panel,{id:`favorite`,children:`Favorite tab content`})]}),_=()=>f.jsxs(s.Container,{defaultActiveKey:`profile`,children:[f.jsxs(s.List,{children:[f.jsx(s.Tab,{"aria-controls":`user`,title:`User`,icon:`user`,tag:13}),f.jsx(s.Tab,{"aria-controls":`calendar`,title:`Calendar`,icon:`calendar`,tag:54}),f.jsx(s.Tab,{"aria-controls":`favorite`,title:`Favorite`,icon:`star`,tag:`999+`,tooltip:`1534 Favorite items`})]}),f.jsx(s.Panel,{id:`user`,children:`Users tab content`}),f.jsx(s.Panel,{id:`calendar`,children:`Calendar tab content`}),f.jsx(s.Panel,{id:`favorite`,children:`Favorite tab content`})]}),v=()=>f.jsxs(s.Container,{defaultActiveKey:`user`,children:[f.jsxs(s.List,{children:[f.jsx(s.Tab,{"aria-controls":`user`,title:`User`,icon:`user`,tag:13}),f.jsx(s.Tab,{"aria-controls":`notification`,title:`A much too long title that will trigger the overflow limit`,icon:`information-stroke`,tag:`999+`,tooltip:`1239 notifications - A much too long title that will trigger the overflow limit`})]}),f.jsx(s.Panel,{id:`user`,children:`Users tab content`}),f.jsx(s.Panel,{id:`notification`,children:f.jsx(`h2`,{children:`About tab content`})})]}),y=()=>{let[e,t]=d.useState(`home`);return f.jsxs(s.Container,{activeKey:e,onSelect:(e,n)=>t(n),children:[f.jsxs(s.List,{children:[f.jsx(s.Tab,{"aria-controls":`home`,title:`Home`}),f.jsx(s.Tab,{"aria-controls":`profile`,title:`Profile`}),f.jsx(s.Tab,{"aria-controls":`contact`,title:`Contact`,disabled:!0})]}),f.jsx(s.Panel,{id:`home`,children:`Tab content for Home`}),f.jsx(s.Panel,{id:`profile`,children:`Tab content for Profile`}),f.jsx(s.Panel,{id:`contact`,children:`Tab content for Contact`})]})},b=()=>f.jsxs(s.Container,{defaultActiveKey:`profile`,children:[f.jsxs(s.List,{children:[f.jsx(s.Tab,{"aria-controls":`user`,title:`User`,icon:`user`,tag:13,statusDot:o.beta}),f.jsx(s.Tab,{"aria-controls":`calendar`,title:`Calendar`,icon:`calendar`,tag:54,statusDot:o.information}),f.jsx(s.Tab,{"aria-controls":`favorite`,title:`Favorite`,icon:`star`,tag:`999+`,tooltip:`1534 Favorite items`,statusDot:o.success})]}),f.jsx(s.Panel,{id:`user`,children:`Users tab content`}),f.jsx(s.Panel,{id:`calendar`,children:`Calendar tab content`}),f.jsx(s.Panel,{id:`favorite`,children:`Favorite tab content`})]}),x=()=>f.jsx(s,{tabs:[{tabTitle:`Tabs 1`,tabContent:f.jsx(f.Fragment,{children:`Tab 1`})},{tabTitle:{title:`Tabs 2`},tabContent:f.jsx(f.Fragment,{children:`Tab 2`})},{tabTitle:{title:`Tabs 3`,icon:`user`,tag:`999+`,tooltip:`1534 Favorite`},tabContent:f.jsx(f.Fragment,{children:`Tab 3`})}]}),S=[`Styles`,`TabsWithError`,`TabsWithIcon`,`TabsWithTag`,`TabsWithLongTitles`,`TabStandaloneControlled`,`TabsWithStatusDot`,`TabAPI`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => (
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