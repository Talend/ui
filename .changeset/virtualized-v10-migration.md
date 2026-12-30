---
"@talend/react-components": major
"@talend/design-system": major
"@talend/react-forms": major
"@talend/react-containers": major
"@talend/react-dataviz": major
"@talend/react-faceted-search": major
"@talend/react-faceted-search-query-client": major
"@talend/react-stepper": major
---

Upgrade `react-virtualized` to 10.0.2 and migrate virtualized lists, tables, trees, enumeration, and lazy-loading components to the v10 API.

Breaking migration: `react-virtualized` 10 removes `AutoSizer`, deep-package compatibility assumptions, the separate DefinitelyTyped dependency, and the legacy UMD export. Consumers must no longer import or reference `AutoSizer` from `react-virtualized`; it is now provided by `react-virtualized-auto-sizer` using its `renderProp` API instead of `children`. Update custom wrappers and test mocks that pass `children` to `AutoSizer`, and do not rely on the removed UMD/DefinitelyTyped surfaces. The Talend components preserve fixed-height behavior and dynamic sizing by mapping `disableHeight` to the split sizer and the v10 `renderProp` result.
