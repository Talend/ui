import{j as e}from"./iframe-BA-tjxGf.js";import{A as o}from"./ActionList.component-D33XT5JN.js";import"./preload-helper-PPVm8Dsz.js";import"./Action.component-MK62PPsZ.js";import"./ActionButton.component-DN74m5zi.js";import"./TooltipTrigger.component-D6ZCrcvK.js";import"./index-CzKwrJ5q.js";import"./CircularProgress.component-ByDQYNg8.js";import"./constants-CZYEPhht.js";import"./translate-MQecVqhR.js";import"./withTranslation-0KuDyVrl.js";import"./Skeleton.component-BGQyoQUM.js";import"./index-DcCmQLT0.js";import"./theme-DYUC9uiW.js";import"./OverlayTrigger.component-CV5hkT6P.js";import"./RootCloseWrapper-Bs58DQdm.js";import"./Popover-BkLzf3QE.js";import"./Transition-BVErvkNc.js";import"./ActionSplitDropdown.component-DrvCTD1e.js";import"./SplitButton-D6YvUBcv.js";import"./inheritsLoose-COTmXSBG.js";import"./DropdownButton-Di7-1DbP.js";import"./ActionIconToggle.component-4wPCrXz4.js";import"./Actions.component-yj-zP_ou.js";const t=[{label:"Recent datasets",icon:"talend-clock","data-feature":"actionlist.item",onClick:()=>console.log("Recent clicked")},{label:"Favorite datasets of the year 2019",iconName:"star","data-feature":"actionlist.item",onClick:()=>console.log("Favorite clicked"),beta:!0,active:!0},{label:"Certified datasets",icon:"talend-badge","data-feature":"actionlist.item",onClick:()=>console.log("Certified clicked")},{label:"All datasets",icon:"talend-expanded","data-feature":"actionlist.item",onClick:()=>console.log("All clicked")},{label:"Import file",icon:"talend-folder","data-feature":"actionlist.item",onClick:()=>console.log("Import clicked")},{label:"Use magic",icon:"talend-tdp-negative","data-feature":"actionlist.item",onClick:()=>console.log("Magic clicked")}],T={title:"Components/Navigation/ActionList",component:o,tags:["autodocs"]},A={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},I={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",reverse:!0})})},P={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"You can add your custom classnames to the container and items"}),e.jsx("pre",{children:`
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
