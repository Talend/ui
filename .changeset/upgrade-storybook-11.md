---
"@talend/react-components": patch
"@talend/react-containers": patch
"@talend/react-dataviz": patch
"@talend/design-system": patch
"@talend/react-faceted-search": patch
"@talend/icons": patch
"@talend/react-storybook-cmf": major
"@talend/storybook-docs": patch
"@talend/scripts-config-storybook-lib": patch
"@talend/react-forms": patch
---

Upgrade the repository Storybook configuration and development dependencies to the published Storybook 11 release candidate.

`@talend/react-storybook-cmf` now requires Storybook `11.0.0-rc.1` in its peer dependencies instead of Storybook 10. This is a breaking compatibility change for consumers that still use Storybook 10. Other published packages in this migration only update Storybook development tooling and do not change public Storybook peer requirements.
