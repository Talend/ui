import{j as e}from"./iframe-D9nw6eP6.js";import{A as o}from"./ActionList.component-B0NbQ6da.js";import"./preload-helper-PPVm8Dsz.js";import"./Action.component-B-aKQysb.js";import"./ActionButton.component-DXXv48RX.js";import"./TooltipTrigger.component-Br-d0fq5.js";import"./index-Dh0modwt.js";import"./CircularProgress.component-Ht_XwjkZ.js";import"./constants-CZYEPhht.js";import"./translate-BbRLGh41.js";import"./withTranslation-B4shG_U4.js";import"./Skeleton.component-DjIoiadd.js";import"./index-w2DZCUtt.js";import"./theme-CX6Y44MI.js";import"./OverlayTrigger.component-BO42VFkH.js";import"./RootCloseWrapper-CIBNP5-E.js";import"./Popover-xiiaFVrq.js";import"./Transition-t3JLvByU.js";import"./ActionSplitDropdown.component-CLsX64Ht.js";import"./SplitButton-DVJYykR5.js";import"./inheritsLoose--PFasTsD.js";import"./DropdownButton-DAyJACzj.js";import"./ActionIconToggle.component-Cj1o1dxc.js";import"./Actions.component-C15WnCaW.js";const t=[{label:"Recent datasets",icon:"talend-clock","data-feature":"actionlist.item",onClick:()=>console.log("Recent clicked")},{label:"Favorite datasets of the year 2019",iconName:"star","data-feature":"actionlist.item",onClick:()=>console.log("Favorite clicked"),beta:!0,active:!0},{label:"Certified datasets",icon:"talend-badge","data-feature":"actionlist.item",onClick:()=>console.log("Certified clicked")},{label:"All datasets",icon:"talend-expanded","data-feature":"actionlist.item",onClick:()=>console.log("All clicked")},{label:"Import file",icon:"talend-folder","data-feature":"actionlist.item",onClick:()=>console.log("Import clicked")},{label:"Use magic",icon:"talend-tdp-negative","data-feature":"actionlist.item",onClick:()=>console.log("Magic clicked")}],T={title:"Components/Navigation/ActionList",component:o,tags:["autodocs"]},A={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},I={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",reverse:!0})})},P={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"You can add your custom classnames to the container and items"}),e.jsx("pre",{children:`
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
