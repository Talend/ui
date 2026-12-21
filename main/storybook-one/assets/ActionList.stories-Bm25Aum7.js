import{j as e}from"./iframe-_78bpO3l.js";import{A as o}from"./ActionList.component-EP-wbAYl.js";import"./preload-helper-PPVm8Dsz.js";import"./Action.component-eMZRI2g7.js";import"./ActionButton.component-3Dj4J3jQ.js";import"./TooltipTrigger.component-BKAoBBpG.js";import"./index-Chw-j8Le.js";import"./CircularProgress.component-DprceeAX.js";import"./constants-CZYEPhht.js";import"./translate-FpHi-0Kw.js";import"./withTranslation-mmOb007N.js";import"./Skeleton.component-DAVtWAD6.js";import"./index-O-lHx2BI.js";import"./theme-BW192tqf.js";import"./OverlayTrigger.component-CYdWBp_G.js";import"./RootCloseWrapper-DfJzRjTj.js";import"./Popover-BWGuvfvY.js";import"./Transition-CW1s9P_m.js";import"./ActionSplitDropdown.component-CnK8egng.js";import"./SplitButton-CHZ3rQ-H.js";import"./inheritsLoose-CuN72QMp.js";import"./DropdownButton-CMYLuWgo.js";import"./ActionIconToggle.component-BpXLxmwu.js";import"./Actions.component-DwpxOQCw.js";const t=[{label:"Recent datasets",icon:"talend-clock","data-feature":"actionlist.item",onClick:()=>console.log("Recent clicked")},{label:"Favorite datasets of the year 2019",iconName:"star","data-feature":"actionlist.item",onClick:()=>console.log("Favorite clicked"),beta:!0,active:!0},{label:"Certified datasets",icon:"talend-badge","data-feature":"actionlist.item",onClick:()=>console.log("Certified clicked")},{label:"All datasets",icon:"talend-expanded","data-feature":"actionlist.item",onClick:()=>console.log("All clicked")},{label:"Import file",icon:"talend-folder","data-feature":"actionlist.item",onClick:()=>console.log("Import clicked")},{label:"Use magic",icon:"talend-tdp-negative","data-feature":"actionlist.item",onClick:()=>console.log("Magic clicked")}],T={title:"Components/Navigation/ActionList",component:o,tags:["autodocs"]},A={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},I={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",reverse:!0})})},P={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"You can add your custom classnames to the container and items"}),e.jsx("pre",{children:`
.custom-container-classname {
    border: 5px solid turquoise;
}

.custom-item-classname {
    background-color: pink;
}
                    `}),e.jsx("pre",{children:`
<ActionList
    className={'custom-container-classname'}
    itemClassName={'custom-item-classname'}
    {...otherProps}
/>
            `}),e.jsx("style",{children:`.custom-container-classname {
                        border: 5px solid turquoise;
                    }

                    .custom-item-classname {
                        background-color: pink;
                    }`}),e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",className:"custom-container-classname",itemClassName:"custom-item-classname"})})]})},R={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:[t[1]],onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},L=["Default","Reverse","WithCustomClassNames","Single"];export{A as Default,I as Reverse,R as Single,P as WithCustomClassNames,L as __namedExportsOrder,T as default};
