import{j as e}from"./iframe-BX5pRom9.js";import{A as o}from"./ActionList.component-BnCF9_Jd.js";import"./preload-helper-PPVm8Dsz.js";import"./Action.component-E_CwoP8T.js";import"./ActionButton.component-Rt5ZtPdK.js";import"./TooltipTrigger.component-BCctm6Lq.js";import"./index-DgnBQ4Kx.js";import"./CircularProgress.component-DnJAzPfb.js";import"./constants-CZYEPhht.js";import"./translate-CgI0WJYJ.js";import"./withTranslation-COIuBVLs.js";import"./Skeleton.component-moIKYWo6.js";import"./index-Bx3rmIfO.js";import"./theme-CcRs9SFo.js";import"./OverlayTrigger.component-D_9vj-Kq.js";import"./useRootClose-GxJj3lrC.js";import"./Popover-C-NWnZIl.js";import"./createPopper-BujHSjT5.js";import"./Transition-D2RR-s_G.js";import"./ActionSplitDropdown.component-9RN0sLEZ.js";import"./SplitButton-CAJi8mI2.js";import"./inheritsLoose-YtC-ZNmq.js";import"./DropdownButton-DpYzApua.js";import"./ActionIconToggle.component-Cqc0Omrt.js";import"./Actions.component-uQC8uJpF.js";const t=[{label:"Recent datasets",icon:"talend-clock","data-feature":"actionlist.item",onClick:()=>console.log("Recent clicked")},{label:"Favorite datasets of the year 2019",iconName:"star","data-feature":"actionlist.item",onClick:()=>console.log("Favorite clicked"),beta:!0,active:!0},{label:"Certified datasets",icon:"talend-badge","data-feature":"actionlist.item",onClick:()=>console.log("Certified clicked")},{label:"All datasets",icon:"talend-expanded","data-feature":"actionlist.item",onClick:()=>console.log("All clicked")},{label:"Import file",icon:"talend-folder","data-feature":"actionlist.item",onClick:()=>console.log("Import clicked")},{label:"Use magic",icon:"talend-tdp-negative","data-feature":"actionlist.item",onClick:()=>console.log("Magic clicked")}],A={title:"Components/Navigation/ActionList",component:o,tags:["autodocs"]},I={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},P={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",reverse:!0})})},R={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"You can add your custom classnames to the container and items"}),e.jsx("pre",{children:`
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
