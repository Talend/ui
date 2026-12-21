import{j as e}from"./iframe-XPjYwjxs.js";import{A as o}from"./ActionList.component-DxH5NdAX.js";import"./preload-helper-PPVm8Dsz.js";import"./Action.component-BipH0u_-.js";import"./ActionButton.component-Bqk_dzbu.js";import"./TooltipTrigger.component-CvPcu5G6.js";import"./index-BEpBX_rd.js";import"./CircularProgress.component-bngzwRkD.js";import"./constants-CZYEPhht.js";import"./translate-BDfyiyv3.js";import"./withTranslation-ALz_6CS1.js";import"./Skeleton.component-B6ar1w4y.js";import"./index-CEjG_BIf.js";import"./theme-B9NaP78v.js";import"./OverlayTrigger.component-BwH0f98F.js";import"./RootCloseWrapper-avi3XB64.js";import"./Popover-BF4vH3q5.js";import"./Transition-DB2fj-63.js";import"./ActionSplitDropdown.component-DowPqQ5p.js";import"./SplitButton-22oxDCwC.js";import"./inheritsLoose-DLpdQdk4.js";import"./DropdownButton-CwzesUzO.js";import"./ActionIconToggle.component-De6e2Fa8.js";import"./Actions.component-MKQqzYog.js";const t=[{label:"Recent datasets",icon:"talend-clock","data-feature":"actionlist.item",onClick:()=>console.log("Recent clicked")},{label:"Favorite datasets of the year 2019",iconName:"star","data-feature":"actionlist.item",onClick:()=>console.log("Favorite clicked"),beta:!0,active:!0},{label:"Certified datasets",icon:"talend-badge","data-feature":"actionlist.item",onClick:()=>console.log("Certified clicked")},{label:"All datasets",icon:"talend-expanded","data-feature":"actionlist.item",onClick:()=>console.log("All clicked")},{label:"Import file",icon:"talend-folder","data-feature":"actionlist.item",onClick:()=>console.log("Import clicked")},{label:"Use magic",icon:"talend-tdp-negative","data-feature":"actionlist.item",onClick:()=>console.log("Magic clicked")}],T={title:"Components/Navigation/ActionList",component:o,tags:["autodocs"]},A={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},I={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",reverse:!0})})},P={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"You can add your custom classnames to the container and items"}),e.jsx("pre",{children:`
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
