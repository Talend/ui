import{j as e}from"./iframe-BRyx5ou1.js";import{A as o}from"./ActionList.component-Cljg8Ztf.js";import"./preload-helper-PPVm8Dsz.js";import"./Action.component-BKBTZJ7N.js";import"./ActionButton.component-CUvYDrTI.js";import"./TooltipTrigger.component-BUzq6Ahu.js";import"./index-BV5JOfyD.js";import"./CircularProgress.component-CYocDxTq.js";import"./constants-CZYEPhht.js";import"./translate-5mR91hWw.js";import"./withTranslation-CABwafjr.js";import"./Skeleton.component-CE5DXJ7Q.js";import"./index-BfcT6QLR.js";import"./theme-B1hDQVTO.js";import"./OverlayTrigger.component-CEtVWoZz.js";import"./useRootClose-D1qQQP6n.js";import"./Popover-BglKUy-M.js";import"./createPopper-BujHSjT5.js";import"./Transition-Bf4hMs20.js";import"./ActionSplitDropdown.component-yvbyDD8c.js";import"./SplitButton-B--l4QLD.js";import"./inheritsLoose-gpeBexmV.js";import"./DropdownButton-ATyTrq2C.js";import"./ActionIconToggle.component-BXfAN9kA.js";import"./Actions.component-C6BDz0yd.js";const t=[{label:"Recent datasets",icon:"talend-clock","data-feature":"actionlist.item",onClick:()=>console.log("Recent clicked")},{label:"Favorite datasets of the year 2019",iconName:"star","data-feature":"actionlist.item",onClick:()=>console.log("Favorite clicked"),beta:!0,active:!0},{label:"Certified datasets",icon:"talend-badge","data-feature":"actionlist.item",onClick:()=>console.log("Certified clicked")},{label:"All datasets",icon:"talend-expanded","data-feature":"actionlist.item",onClick:()=>console.log("All clicked")},{label:"Import file",icon:"talend-folder","data-feature":"actionlist.item",onClick:()=>console.log("Import clicked")},{label:"Use magic",icon:"talend-tdp-negative","data-feature":"actionlist.item",onClick:()=>console.log("Magic clicked")}],A={title:"Components/Navigation/ActionList",component:o,tags:["autodocs"]},I={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},P={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",reverse:!0})})},R={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"You can add your custom classnames to the container and items"}),e.jsx("pre",{children:`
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
                    }`}),e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",className:"custom-container-classname",itemClassName:"custom-item-classname"})})]})},L={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:[t[1]],onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},q=["Default","Reverse","WithCustomClassNames","Single"];export{I as Default,P as Reverse,L as Single,R as WithCustomClassNames,q as __namedExportsOrder,A as default};
