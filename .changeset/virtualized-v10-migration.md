---
"@talend/react-components": major
"@talend/design-system": major
"@talend/react-forms": major
"@talend/react-containers": major
"@talend/react-dataviz": major
"@talend/react-faceted-search": major
"@talend/react-faceted-search-query-client": major
"@talend/react-stepper": major
"@talend/scripts-config-storybook-lib": major
---

Upgrade `react-virtualized` to 10.0.2 and migrate virtualized lists, tables, trees, enumeration, and lazy-loading components to the v10 API.

Breaking migration: `react-virtualized` 10 removes `AutoSizer`, the `scrollToIndex`/`scrollToAlignment` controlled props, deep-package imports, the separate DefinitelyTyped dependency, and the legacy UMD export. `AutoSizer` now comes from `react-virtualized-auto-sizer` and uses `renderProp` instead of function children; its dimensions can be `undefined` until measured. Guard virtualized list rendering until required dimensions are available, or use an explicit default height where appropriate. Replace controlled scroll props with ref methods such as `listRef.current?.scrollToRow({ index, align })`. Update mocks and do not rely on removed UMD or DefinitelyTyped surfaces.
