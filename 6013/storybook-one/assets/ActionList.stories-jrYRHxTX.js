import{j as e}from"./iframe-BQaNSSQf.js";import{A as o}from"./ActionList.component-C8ebegho.js";import"./preload-helper-PPVm8Dsz.js";import"./Action.component-CCjJgc4t.js";import"./ActionButton.component-CpnMx3sC.js";import"./TooltipTrigger.component-CoqaJxZb.js";import"./index-B2OVGmEr.js";import"./CircularProgress.component-xbLHcjyD.js";import"./constants-CZYEPhht.js";import"./translate-DFmt8OHT.js";import"./withTranslation-AwcvMVTU.js";import"./Skeleton.component-CWFduDcp.js";import"./index-DKSmk1wx.js";import"./theme-DzZPvq_F.js";import"./OverlayTrigger.component-DsSfQz8L.js";import"./useRootClose-DLdZVssc.js";import"./Popover-CplSEWQA.js";import"./createPopper-BujHSjT5.js";import"./Transition-DxvaVdL_.js";import"./ActionSplitDropdown.component-nNVtZmwJ.js";import"./SplitButton-CaO9Wgt3.js";import"./inheritsLoose-B2VCpyxL.js";import"./DropdownButton-DzC4eg5X.js";import"./ActionIconToggle.component-DwPsRbwT.js";import"./Actions.component-DkxuyVSp.js";const t=[{label:"Recent datasets",icon:"talend-clock","data-feature":"actionlist.item",onClick:()=>console.log("Recent clicked")},{label:"Favorite datasets of the year 2019",iconName:"star","data-feature":"actionlist.item",onClick:()=>console.log("Favorite clicked"),beta:!0,active:!0},{label:"Certified datasets",icon:"talend-badge","data-feature":"actionlist.item",onClick:()=>console.log("Certified clicked")},{label:"All datasets",icon:"talend-expanded","data-feature":"actionlist.item",onClick:()=>console.log("All clicked")},{label:"Import file",icon:"talend-folder","data-feature":"actionlist.item",onClick:()=>console.log("Import clicked")},{label:"Use magic",icon:"talend-tdp-negative","data-feature":"actionlist.item",onClick:()=>console.log("Magic clicked")}],A={title:"Components/Navigation/ActionList",component:o,tags:["autodocs"]},I={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},P={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",reverse:!0})})},R={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"You can add your custom classnames to the container and items"}),e.jsx("pre",{children:`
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
