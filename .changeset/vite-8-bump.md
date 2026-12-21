---
'@talend/icons': patch
'@talend/bootstrap-theme': patch
'@talend/scripts-config-storybook-lib': patch
---

Update Vite from 7.3.8 to 8.4.4 (and @vitejs/plugin-react to 6.3.1). Build config moves from `rollupOptions` to `rolldownOptions`, and the react-virtualized pre-bundling fix is now a Rolldown plugin instead of `esbuild-plugin-react-virtualized`.
