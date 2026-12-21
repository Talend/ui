import{j as e}from"./iframe-Bb7sZZGA.js";import{A as o}from"./ActionList.component-D6sO8wz5.js";import"./preload-helper-PPVm8Dsz.js";import"./Action.component-BqO3haW3.js";import"./ActionButton.component-DJbG9vF1.js";import"./TooltipTrigger.component-DUZztnuv.js";import"./index-Cu9ThMbh.js";import"./CircularProgress.component-xWAA3njs.js";import"./constants-CZYEPhht.js";import"./translate-CdsUUjwc.js";import"./withTranslation-Djnhqzry.js";import"./Skeleton.component-BRx39Ean.js";import"./index-By8IWWe6.js";import"./theme-G74rGtPp.js";import"./OverlayTrigger.component-BdvPSp5w.js";import"./RootCloseWrapper-C-uD0KqN.js";import"./Popover-B7lIyxdm.js";import"./Transition-CMYzw-7K.js";import"./ActionSplitDropdown.component-CGPDnMSE.js";import"./SplitButton-IiEuGUPt.js";import"./inheritsLoose-CjDg_raM.js";import"./DropdownButton-Whf0IpMM.js";import"./ActionIconToggle.component-B9mO_u5t.js";import"./Actions.component-DaXRSrtF.js";const t=[{label:"Recent datasets",icon:"talend-clock","data-feature":"actionlist.item",onClick:()=>console.log("Recent clicked")},{label:"Favorite datasets of the year 2019",iconName:"star","data-feature":"actionlist.item",onClick:()=>console.log("Favorite clicked"),beta:!0,active:!0},{label:"Certified datasets",icon:"talend-badge","data-feature":"actionlist.item",onClick:()=>console.log("Certified clicked")},{label:"All datasets",icon:"talend-expanded","data-feature":"actionlist.item",onClick:()=>console.log("All clicked")},{label:"Import file",icon:"talend-folder","data-feature":"actionlist.item",onClick:()=>console.log("Import clicked")},{label:"Use magic",icon:"talend-tdp-negative","data-feature":"actionlist.item",onClick:()=>console.log("Magic clicked")}],T={title:"Components/Navigation/ActionList",component:o,tags:["autodocs"]},A={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},I={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",reverse:!0})})},P={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"You can add your custom classnames to the container and items"}),e.jsx("pre",{children:`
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
