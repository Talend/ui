import{j as e}from"./iframe-g87YpLt4.js";import{A as o}from"./ActionList.component-D0un08_z.js";import"./preload-helper-PPVm8Dsz.js";import"./Action.component-CJoVHUVk.js";import"./ActionButton.component-DzWRdzvQ.js";import"./TooltipTrigger.component-lb1uFMGj.js";import"./index-9rYZadav.js";import"./CircularProgress.component-D_Zy0c-u.js";import"./constants-CZYEPhht.js";import"./translate-CW8BP-Pf.js";import"./withTranslation-BLtk1AWv.js";import"./Skeleton.component-CgTa2RVB.js";import"./index-CvEOFG0t.js";import"./theme-ByfbvRQQ.js";import"./OverlayTrigger.component-C5x2n6II.js";import"./RootCloseWrapper-CURtQzy5.js";import"./Popover-BT7VMlvS.js";import"./Transition-DLE069hI.js";import"./ActionSplitDropdown.component-3DjR4XLU.js";import"./SplitButton-CgzidMCt.js";import"./inheritsLoose-DPL6OxMb.js";import"./DropdownButton-DJrsH17s.js";import"./ActionIconToggle.component-WXKu5Jls.js";import"./Actions.component-GNbnEafw.js";const t=[{label:"Recent datasets",icon:"talend-clock","data-feature":"actionlist.item",onClick:()=>console.log("Recent clicked")},{label:"Favorite datasets of the year 2019",iconName:"star","data-feature":"actionlist.item",onClick:()=>console.log("Favorite clicked"),beta:!0,active:!0},{label:"Certified datasets",icon:"talend-badge","data-feature":"actionlist.item",onClick:()=>console.log("Certified clicked")},{label:"All datasets",icon:"talend-expanded","data-feature":"actionlist.item",onClick:()=>console.log("All clicked")},{label:"Import file",icon:"talend-folder","data-feature":"actionlist.item",onClick:()=>console.log("Import clicked")},{label:"Use magic",icon:"talend-tdp-negative","data-feature":"actionlist.item",onClick:()=>console.log("Magic clicked")}],T={title:"Components/Navigation/ActionList",component:o,tags:["autodocs"]},A={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top"})})},I={render:()=>e.jsx("div",{style:{display:"inline-table"},children:e.jsx(o,{id:"context",actions:t,onSelect:()=>console.log("onItemSelect"),onToggleDock:()=>console.log("onToggleDock"),tooltipPlacement:"top",reverse:!0})})},P={render:()=>e.jsxs("div",{children:[e.jsx("p",{children:"You can add your custom classnames to the container and items"}),e.jsx("pre",{children:`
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
