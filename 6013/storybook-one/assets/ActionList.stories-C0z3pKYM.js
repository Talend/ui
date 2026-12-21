import{j as e}from"./iframe-BwyNGn-o.js";import{A as o}from"./ActionList.component-CDB8XbKX.js";import"./preload-helper-PPVm8Dsz.js";import"./Action.component-BpThBE2Q.js";import"./ActionButton.component-FyV-2ULE.js";import"./TooltipTrigger.component-CZzKCK5p.js";import"./index-B89hCkTK.js";import"./CircularProgress.component-DijRVE5c.js";import"./constants-CZYEPhht.js";import"./translate-By3D86MD.js";import"./withTranslation-BePsrHQM.js";import"./Skeleton.component-cTCcfXOQ.js";import"./index-BBDRE0CJ.js";import"./theme-BBakgC7s.js";import"./OverlayTrigger.component-Dd24wyaj.js";import"./useRootClose-CL--XZNY.js";import"./Popover-8lX4Xo5T.js";import"./createPopper-BujHSjT5.js";import"./Transition-6_seCy7t.js";import"./ActionSplitDropdown.component-CgzHIP1a.js";import"./SplitButton-BKG2Tb3M.js";import"./inheritsLoose-DRjvWTm2.js";import"./DropdownButton-BTmK7vmw.js";import"./ActionIconToggle.component-Bj1EHcR-.js";import"./Actions.component-VEsICZPC.js";const t=[{label:"Recent datasets",icon:"talend-clock","data-feature":"actionlist.item",onClick:()=>console.log("Recent clicked")},{label:"Favorite datasets of the year 2019",iconName:"star","data-feature":"actionlist.item",onClick:()=>console.log("Favorite clicked"),beta:!0,active:!0},{label:"Certified datasets",icon:"talend-badge","data-feature":"actionlist.item",onClick:()=>console.log("Certified clicked")},{label:"All datasets",icon:"talend-expanded","data-feature":"actionlist.item",onClick:()=>console.log("All clicked")},{label:"Import file",icon:"talend-folder","data-feature":"actionlist.item",onClick:()=>console.log("Import clicked")},{label:"Use magic",icon:"talend-tdp-negative","data-feature":"actionlist.item",onClick:()=>console.log("Magic clicked")}],A={title:"Components/Navigation/ActionList",component:o,tags:["autodocs"]},I={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},P={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",reverse:!0})})},R={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"You can add your custom classnames to the container and items"}),e.jsx("pre",{children:`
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
