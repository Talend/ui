---
'@talend/react-bootstrap': patch
'@talend/react-components': patch
'@talend/design-system': patch
'@talend/react-stepper': patch
---

chore(deps): upgrade react-transition-group from 2.9.0 to 4.4.5

`@talend/react-stepper` does not use `react-transition-group` directly, so it is no longer a peer dependency.
If you pass a custom `animation` / `transition` component to `@talend/react-bootstrap`, use `react-transition-group` v4.
