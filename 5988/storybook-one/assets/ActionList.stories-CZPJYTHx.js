import{j as e}from"./iframe-Dfcx1Hae.js";import{A as o}from"./ActionList.component-CPuTT_2Y.js";import"./preload-helper-PPVm8Dsz.js";import"./Action.component-C0z8lTc5.js";import"./ActionButton.component-BwyEnDAO.js";import"./TooltipTrigger.component-DqjAOHH4.js";import"./index-BdGAMyom.js";import"./CircularProgress.component-B2LmBzB1.js";import"./constants-CZYEPhht.js";import"./translate-CdF733MK.js";import"./withTranslation-CkNJd1CR.js";import"./Skeleton.component-C9F2DdE8.js";import"./index-D8SCXZNm.js";import"./theme-DSx2nTMP.js";import"./OverlayTrigger.component-C28v6zQq.js";import"./RootCloseWrapper-BC2is9W_.js";import"./Popover-CzHFTcOZ.js";import"./Transition-N8InEtg5.js";import"./ActionSplitDropdown.component-BZMhq8it.js";import"./SplitButton-BNVvSeTL.js";import"./inheritsLoose-QeUUhwLT.js";import"./DropdownButton--7gCKO14.js";import"./ActionIconToggle.component-D5FGdgub.js";import"./Actions.component-DFuXZDzs.js";const t=[{label:"Recent datasets",icon:"talend-clock","data-feature":"actionlist.item",onClick:()=>console.log("Recent clicked")},{label:"Favorite datasets of the year 2019",iconName:"star","data-feature":"actionlist.item",onClick:()=>console.log("Favorite clicked"),beta:!0,active:!0},{label:"Certified datasets",icon:"talend-badge","data-feature":"actionlist.item",onClick:()=>console.log("Certified clicked")},{label:"All datasets",icon:"talend-expanded","data-feature":"actionlist.item",onClick:()=>console.log("All clicked")},{label:"Import file",icon:"talend-folder","data-feature":"actionlist.item",onClick:()=>console.log("Import clicked")},{label:"Use magic",icon:"talend-tdp-negative","data-feature":"actionlist.item",onClick:()=>console.log("Magic clicked")}],T={title:"Components/Navigation/ActionList",component:o,tags:["autodocs"]},A={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},I={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",reverse:!0})})},P={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"You can add your custom classnames to the container and items"}),e.jsx("pre",{children:`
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
