import{j as e}from"./iframe-PzMqrm8C.js";import{A as o}from"./ActionList.component-B70tg407.js";import"./preload-helper-PPVm8Dsz.js";import"./Action.component-CP5aKrI4.js";import"./ActionButton.component-B7zsoFuA.js";import"./TooltipTrigger.component-DaAglOOA.js";import"./index-DvDAFFSp.js";import"./CircularProgress.component-C5onS07z.js";import"./constants-CZYEPhht.js";import"./translate-DeRbPgBf.js";import"./withTranslation-DJ5kAEqa.js";import"./Skeleton.component-BzTgFeM6.js";import"./index-CqtJ6sLJ.js";import"./theme-C0e0ZHNt.js";import"./OverlayTrigger.component-Dyb5s0FT.js";import"./RootCloseWrapper-DjtO1Gk5.js";import"./interopRequireDefault-CBIuXflU.js";import"./Popover-6le2O1_q.js";import"./Transition-Cdp7y3aR.js";import"./Transition-CvNwoGY1.js";import"./ActionSplitDropdown.component-Dea99lvr.js";import"./SplitButton-fXmGX37j.js";import"./inheritsLoose-CiX1VFUh.js";import"./DropdownButton-BxIOE4ha.js";import"./ActionIconToggle.component-QoosYC7W.js";import"./Actions.component-DNZiObeN.js";const t=[{label:"Recent datasets",icon:"talend-clock","data-feature":"actionlist.item",onClick:()=>console.log("Recent clicked")},{label:"Favorite datasets of the year 2019",iconName:"star","data-feature":"actionlist.item",onClick:()=>console.log("Favorite clicked"),beta:!0,active:!0},{label:"Certified datasets",icon:"talend-badge","data-feature":"actionlist.item",onClick:()=>console.log("Certified clicked")},{label:"All datasets",icon:"talend-expanded","data-feature":"actionlist.item",onClick:()=>console.log("All clicked")},{label:"Import file",icon:"talend-folder","data-feature":"actionlist.item",onClick:()=>console.log("Import clicked")},{label:"Use magic",icon:"talend-tdp-negative","data-feature":"actionlist.item",onClick:()=>console.log("Magic clicked")}],I={title:"Components/Navigation/ActionList",component:o,tags:["autodocs"]},P={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},R={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",reverse:!0})})},L={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"You can add your custom classnames to the container and items"}),e.jsx("pre",{children:`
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
