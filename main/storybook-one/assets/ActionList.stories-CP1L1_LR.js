import{j as e}from"./iframe-DwL_1sMb.js";import{A as o}from"./ActionList.component-tAmSamLB.js";import"./preload-helper-PPVm8Dsz.js";import"./Action.component-DAuGV2TD.js";import"./ActionButton.component-C2QVGseK.js";import"./TooltipTrigger.component-CikwPlZt.js";import"./index-DcZOVcXz.js";import"./CircularProgress.component-DjAzOahD.js";import"./constants-CZYEPhht.js";import"./translate-CuoYunG4.js";import"./withTranslation-CMGbmLMU.js";import"./Skeleton.component-D7rETUNV.js";import"./index-DtxKcXg2.js";import"./theme-C91YfByC.js";import"./OverlayTrigger.component-CC3Q7G5P.js";import"./RootCloseWrapper-BUCG8-Lk.js";import"./interopRequireDefault-CBIuXflU.js";import"./Popover-CJyUlkOD.js";import"./Transition-Ceq_NtK6.js";import"./Transition-DWx-feuO.js";import"./ActionSplitDropdown.component-C5kdAxQy.js";import"./SplitButton-b-qTT6P_.js";import"./inheritsLoose-BQ-g8gUo.js";import"./DropdownButton-CXkMY-VU.js";import"./ActionIconToggle.component-BhNz9P70.js";import"./Actions.component-CLL_L39C.js";const t=[{label:"Recent datasets",icon:"talend-clock","data-feature":"actionlist.item",onClick:()=>console.log("Recent clicked")},{label:"Favorite datasets of the year 2019",iconName:"star","data-feature":"actionlist.item",onClick:()=>console.log("Favorite clicked"),beta:!0,active:!0},{label:"Certified datasets",icon:"talend-badge","data-feature":"actionlist.item",onClick:()=>console.log("Certified clicked")},{label:"All datasets",icon:"talend-expanded","data-feature":"actionlist.item",onClick:()=>console.log("All clicked")},{label:"Import file",icon:"talend-folder","data-feature":"actionlist.item",onClick:()=>console.log("Import clicked")},{label:"Use magic",icon:"talend-tdp-negative","data-feature":"actionlist.item",onClick:()=>console.log("Magic clicked")}],I={title:"Components/Navigation/ActionList",component:o,tags:["autodocs"]},P={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},R={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",reverse:!0})})},L={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"You can add your custom classnames to the container and items"}),e.jsx("pre",{children:`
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
                    }`}),e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",className:"custom-container-classname",itemClassName:"custom-item-classname"})})]})},q={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:[t[1]],onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},E=["Default","Reverse","WithCustomClassNames","Single"];export{P as Default,R as Reverse,q as Single,L as WithCustomClassNames,E as __namedExportsOrder,I as default};
