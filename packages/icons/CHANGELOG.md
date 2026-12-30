# @talend/icons

## 8.0.6

### Patch Changes

- 942e3d7: Generate the icon font with webfont instead of fantasticon. The generated CSS is unchanged; multi-colour icon cut-outs are kept by rewriting their circles and rects as paths.
- ec9eaf5: Update Vite from 7.3.8 to 8.4.4 (and @vitejs/plugin-react to 6.3.1). Build config moves from `rollupOptions` to `rolldownOptions`, and the react-virtualized pre-bundling fix is now a Rolldown plugin instead of `esbuild-plugin-react-virtualized`.
- edb651a: Update Vite from 7.3.7 to 7.3.8.

## 8.0.5

### Patch Changes

- 78ffaec: Upgrade the repository Storybook configuration and development dependencies to the published Storybook 11 release candidate.

  `@talend/react-storybook-cmf` now requires Storybook `11.0.0-rc.1` in its peer dependencies instead of Storybook 10. This is a breaking compatibility change for consumers that still use Storybook 10. Other published packages in this migration only update Storybook development tooling and do not change public Storybook peer requirements.

## 8.0.4

### Patch Changes

- 94f3c92: chore: update svgo

## 8.0.3

### Patch Changes

- 1de4792: chore(deps-dev): bump svgo from 3.3.4 to 3.3.5
- e52b3e1: chore: drop most of the webpack based plugins and old script config files.
- 7dbc2cd: Keep Node.js builtins external in the Rollup/Vite library build so `src/extract.ts`, a Node-only helper used by the package entry, isn't rewritten to browser shims.
- 00ac57c: fix: add missing dev deps (`@storybook/addon-docs`, `react-use`) used by these packages
- 9b87959: chore: drop custom babel plugins

## 8.0.2

### Patch Changes

- 1b28ef5: chore: move devDeps at the repository level, review build, test lint.\

## 8.0.1

### Patch Changes

- 4408b98: chore: upgrade dependencies

## 8.0.0

### Major Changes

- ecbfee8: chore: refactor build to output more ESM.

### Minor Changes

- bb95e38: Fix CVE's by upgrading sq to v6.14.1, tar to 7.5.4 and eslint to 9.39.2

## 7.14.0

### Minor Changes

- ed37213: Update dependencies

## 7.13.0

### Minor Changes

- 3a513cb: Update deps

## 7.12.0

### Minor Changes

- 00e4dde: Bump deps and set RHF to latest with caret

## 7.11.3

### Patch Changes

- de6ae38: Bump dependencies

## 7.11.2

### Patch Changes

- ae979f0: Bump dependencies
- d91656d: Bump webpack-cli@6.0.1

## 7.11.1

### Patch Changes

- 4f5cc5c: Bump security CVE

## 7.11.0

### Minor Changes

- d80737c: Fix remaining dependabot alerts

## 7.10.3

### Patch Changes

- 71a6433: fix: update postcss

## 7.10.2

### Patch Changes

- f321a0d: Remove unused tsconfig.esm.json (initially added to use TSC but we stay with babel at the end)

## 7.10.1

### Patch Changes

- b8f7672: fix module not found error for @talend/react-bootstrap and @talend/icons

## 7.10.0

### Minor Changes

- c3750a1: chore: upgrade dependencies

  Major upgrade for all packages that have a peerDependency on react or react-dom. Those packages now ask for react@18 and react-dom@18.

## 7.9.0

### Minor Changes

- 3bd16fc: Add support to ESM

### Patch Changes

- d053412: Fix esm script
- 9b66a09: Improve changes needed for cypress and simplify scripts

## 7.8.0

### Minor Changes

- d409b57: feat(TMC-27713/icons): update qlik favicon

## 7.7.2

### Patch Changes

- e521344: Update Talend logo and favicon with the new grey 'talend' wordmark.

## 7.7.1

### Patch Changes

- 1abc22f: chore: upgrade dependencies

## 7.7.0

### Minor Changes

- 9568363: Use include instead of same-origin in the credentials option of fetch.

## 7.6.0

### Minor Changes

- 3dc3100: added icon `panel-left` in size `S`
  added icon `panel-left` in size `M`
  added icon `panel-left` in size `L`

## 7.5.0

### Minor Changes

- c317063: added icon `panel-left` in size `L`
- c317063: added icon `panel-left` in size `M`
- c317063: added icon `panel-left` in size `S`

## 7.4.1

### Patch Changes

- 3a98981: fix(icons): add qlik-negative icon

## 7.4.0

### Minor Changes

- 076147b: feat: update qlik theme

## 7.3.1

### Patch Changes

- c468f2f: chore: upgrade dependencies

## 7.3.0

### Minor Changes

- 02e2d012c: fix(DFD-336): Update field remover processor icon to remove default filling

## 7.2.0

### Minor Changes

- b9cc5b097: Add missing deps

## 7.1.0

### Minor Changes

- 3f9c8a7bb: update babel config to use babel.config.js instead of .babelrc.json
  add missing deps
  prepare scripts for pnpm
  adapt scripts following changes made in scripts-config-babel

## 7.0.0

### Major Changes

- 96d688489: React: Upgrade to react 18 and @types/react 18

## 6.60.1

### Patch Changes

- 8d73923b3: Update Qlik icons with the one provided by Qlik

## 6.60.0

### Minor Changes

- 6af561463: feat: add Talend Qlik white and dark logos

## 6.59.0

### Minor Changes

- 6cc954983: feat: add qlik icon

## 6.58.1

### Patch Changes

- fca736c31: changed icon `group` in size `L`
- fca736c31: changed icon `group` in size `M`

## 6.58.0

### Minor Changes

- 49d174081: added icon `flow-target-filled` in size `L`
- 49d174081: added icon `flow-target-filled` in size `M`

### Patch Changes

- 49d174081: changed icon `group` in size `L`
- 49d174081: changed icon `job` in size `L`
- 49d174081: changed icon `job` in size `M`
- 49d174081: changed icon `job` in size `S`

## 6.57.0

### Minor Changes

- 9a5d93e5b: added icon `book-open` in size `L`
- 9a5d93e5b: added icon `book-open` in size `M`
- 9a5d93e5b: added icon `megaphone` in size `L`
- 9a5d93e5b: added icon `megaphone` in size `M`
- 9a5d93e5b: added icon `support-agent` in size `L`
- 9a5d93e5b: added icon `support-agent` in size `M`
- 9a5d93e5b: added icon `workspace` in size `L`
- 9a5d93e5b: added icon `workspace` in size `M`

### Patch Changes

- cf697de02: chore: clean React imports to only used properties
- 9a5d93e5b: changed icon `chevron-double-left` in size `M`
- 9a5d93e5b: changed icon `chevron-double-left` in size `S`
- 9a5d93e5b: changed icon `chevron-double-left` in size `XS`
- 9a5d93e5b: changed icon `contains` in size `S`
- 9a5d93e5b: changed icon `hand-pointer` in size `L`

## 6.56.0

### Minor Changes

- 578d1807e: feat: Add some new svg icons

## 6.55.0

### Minor Changes

- 9db7ef2fe: added icon `curly-braces` in size `L`
- 9db7ef2fe: added icon `curly-braces` in size `M`
- 9db7ef2fe: added icon `curly-braces` in size `S`
- 9db7ef2fe: added icon `smiley-sleepy` in size `L`
- 9db7ef2fe: added icon `smiley-sleepy` in size `M`

### Patch Changes

- 9db7ef2fe: changed icon `hierchical-bottom` in size `M`
- 9db7ef2fe: changed icon `hierchical-bottom` in size `S`
- b0193afbd: chore: upgrade webpack
- 616601fda: chore: clean unnecessary react imports after React v17

  removed by running script `npx react-codemod update-react-imports`

  see doc https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html#removing-unused-react-imports

## 6.54.0

### Minor Changes

- 9d8506a82: added icon `dots-horizontal` in size `L`
- 9d8506a82: added icon `dots-horizontal` in size `M`
- 9d8506a82: added icon `dots-horizontal` in size `S`
- 9d8506a82: added icon `triangle-restart` in size `L`
- 9d8506a82: added icon `triangle-restart` in size `M`

### Patch Changes

- 9d8506a82: changed icon `dots-vertical` in size `L`
- 9d8506a82: changed icon `dots-vertical` in size `M`
- 9d8506a82: changed icon `dots-vertical` in size `S`

## 6.53.0

### Minor Changes

- 672072887: added icon `folder-plus` in size `L`
- 672072887: added icon `folder-plus` in size `M`
- 672072887: added icon `two-vertical-lines-circle` in size `L`
- 672072887: added icon `two-vertical-lines-circle` in size `M`

### Patch Changes

- 672072887: changed icon `chevron-double-left-filled` in size `M`
- 672072887: changed icon `chevron-double-left-stroke` in size `M`
- 672072887: changed icon `chevron-double-right` in size `L`
- 672072887: changed icon `chevron-double-right-filled` in size `L`
- 672072887: changed icon `chevron-double-right-filled` in size `M`
- 672072887: changed icon `chevron-double-right-stroke` in size `L`
- 672072887: changed icon `chevron-double-right-stroke` in size `M`
- 672072887: changed icon `chevron-right` in size `L`
- 672072887: changed icon `diverge` in size `M`
- 672072887: changed icon `diverge` in size `S`
- 672072887: changed icon `dots-vertical` in size `L`
- 672072887: changed icon `dots-vertical` in size `M`
- 672072887: changed icon `dots-vertical` in size `S`
- 672072887: changed icon `home` in size `L`
- 672072887: changed icon `home` in size `M`
- 672072887: changed icon `home` in size `S`
- 672072887: changed icon `slider-controls` in size `M`

## 6.52.0

### Minor Changes

- 76c15bf5e: added icon `platform` in size `L`
- 76c15bf5e: added icon `platform` in size `M`

## 6.51.1

### Patch Changes

- 784fe3919: fix: upgrade webfont-loader

## 6.51.0

### Minor Changes

- 25f96d364: added icon `SQL-templates` in size `L`
- 25f96d364: added icon `SQL-templates` in size `M`
- 25f96d364: added icon `SQL-templates` in size `S`
- 25f96d364: added icon `code` in size `S`
- 25f96d364: added icon `detect-jobs` in size `L`
- 25f96d364: added icon `detect-jobs` in size `M`
- 25f96d364: added icon `drag-and-drop` in size `L`
- 25f96d364: added icon `drag-and-drop` in size `M`
- 25f96d364: added icon `drag-and-drop` in size `S`
- 25f96d364: added icon `job` in size `L`
- 25f96d364: added icon `job` in size `M`
- 25f96d364: added icon `job` in size `S`

### Patch Changes

- 25f96d364: changed icon `api` in size `L`
- 25f96d364: changed icon `api` in size `M`
- 25f96d364: changed icon `application` in size `M`
- 25f96d364: changed icon `application` in size `S`
- 25f96d364: changed icon `arrow-left` in size `L`
- 25f96d364: changed icon `arrow-left` in size `S`
- 25f96d364: changed icon `arrow-left` in size `XS`
- 25f96d364: changed icon `blackboard` in size `M`
- 25f96d364: changed icon `blackboard` in size `S`
- 25f96d364: changed icon `chevron-double-left-filled` in size `L`
- 25f96d364: changed icon `chevron-double-left-filled` in size `M`
- 25f96d364: changed icon `conversion` in size `M`
- 25f96d364: changed icon `import` in size `L`
- 25f96d364: changed icon `information-filled` in size `L`
- 25f96d364: changed icon `information-filled` in size `M`
- 25f96d364: changed icon `information-stroke` in size `M`

## 6.50.0

### Minor Changes

- 5cb57bbee: added icon `application` in size `L`
- 5cb57bbee: added icon `application` in size `M`
- 5cb57bbee: added icon `application` in size `S`

### Patch Changes

- 5cb57bbee: changed icon `arrow-bottom` in size `L`
- 5cb57bbee: changed icon `arrow-bottom` in size `M`
- 5cb57bbee: changed icon `arrow-bottom` in size `S`
- 5cb57bbee: changed icon `asterisk` in size `M`
- 5cb57bbee: changed icon `asterisk` in size `S`
- 5cb57bbee: changed icon `book` in size `M`
- 5cb57bbee: changed icon `book` in size `S`
- 5cb57bbee: changed icon `chevron-double-left-stroke` in size `M`
- 5cb57bbee: changed icon `copy` in size `L`
- 5cb57bbee: changed icon `copy` in size `M`
- 5cb57bbee: changed icon `copy` in size `S`
- 5cb57bbee: changed icon `key` in size `S`

## 6.49.0

### Minor Changes

- 7c2a399eb: added icon `slider-controls` in size `L`
- 7c2a399eb: added icon `slider-controls` in size `M`

### Patch Changes

- 7c2a399eb: changed icon `api` in size `L`
- 7c2a399eb: changed icon `arrows-expand` in size `L`
- 7c2a399eb: changed icon `asterisk` in size `M`
- 7c2a399eb: changed icon `asterisk` in size `S`
- 7c2a399eb: changed icon `bar-charts` in size `M`
- 7c2a399eb: changed icon `blackboard` in size `L`
- 7c2a399eb: changed icon `blackboard` in size `M`
- 7c2a399eb: changed icon `blackboard` in size `S`
- 7c2a399eb: changed icon `box` in size `L`
- 7c2a399eb: changed icon `broom` in size `M`
- 7c2a399eb: changed icon `bubbles` in size `M`
- 7c2a399eb: changed icon `chat` in size `L`
- 7c2a399eb: changed icon `chat` in size `M`
- 7c2a399eb: changed icon `chat` in size `S`
- 7c2a399eb: changed icon `check-filled` in size `L`
- 7c2a399eb: changed icon `check-filled` in size `M`
- 7c2a399eb: changed icon `check-stroke` in size `L`
- 7c2a399eb: changed icon `check-stroke` in size `M`
- 7c2a399eb: changed icon `check-stroke` in size `S`
- 7c2a399eb: changed icon `chevron-double-left-filled` in size `L`
- 7c2a399eb: changed icon `chevron-double-left-filled` in size `M`
- 7c2a399eb: changed icon `chevron-double-left-stroke` in size `L`
- 7c2a399eb: changed icon `chevron-double-left-stroke` in size `M`
- 7c2a399eb: changed icon `chevron-double-right-filled` in size `L`
- 7c2a399eb: changed icon `chevron-double-right-filled` in size `M`
- 7c2a399eb: changed icon `chevron-double-right-stroke` in size `L`
- 7c2a399eb: changed icon `chevron-double-right-stroke` in size `M`
- 7c2a399eb: changed icon `chevron-down-filled` in size `L`
- 7c2a399eb: changed icon `chevron-down-filled` in size `M`
- 7c2a399eb: changed icon `chevron-down-stroke` in size `L`
- 7c2a399eb: changed icon `chevron-down-stroke` in size `M`
- 7c2a399eb: changed icon `chevron-down-stroke` in size `S`
- 7c2a399eb: changed icon `chevron-left-filled` in size `L`
- 7c2a399eb: changed icon `chevron-left-filled` in size `M`
- 7c2a399eb: changed icon `chevron-left-stroke` in size `L`
- 7c2a399eb: changed icon `chevron-left-stroke` in size `M`
- 7c2a399eb: changed icon `chevron-left-stroke` in size `S`
- 7c2a399eb: changed icon `chevron-right-filled` in size `L`
- 7c2a399eb: changed icon `chevron-right-filled` in size `M`
- 7c2a399eb: changed icon `chevron-right-stroke` in size `L`
- 7c2a399eb: changed icon `chevron-right-stroke` in size `M`
- 7c2a399eb: changed icon `chevron-right-stroke` in size `S`
- 7c2a399eb: changed icon `chevron-up-filled` in size `L`
- 7c2a399eb: changed icon `chevron-up-filled` in size `M`
- 7c2a399eb: changed icon `chevron-up-stroke` in size `L`
- 7c2a399eb: changed icon `chevron-up-stroke` in size `M`
- 7c2a399eb: changed icon `chevron-up-stroke` in size `S`
- 7c2a399eb: changed icon `circle-slash` in size `L`
- 7c2a399eb: changed icon `circle-slash` in size `M`
- 7c2a399eb: changed icon `circle-slash` in size `S`
- 7c2a399eb: changed icon `clipperboard-chart` in size `S`
- 7c2a399eb: changed icon `clipperboard-checklist` in size `S`
- 7c2a399eb: changed icon `cloud-arrow-up` in size `M`
- 7c2a399eb: changed icon `cluster` in size `M`
- 7c2a399eb: changed icon `cluster` in size `S`
- 7c2a399eb: changed icon `copy` in size `L`
- 7c2a399eb: changed icon `cross-filled` in size `L`
- 7c2a399eb: changed icon `cross-filled` in size `M`
- 7c2a399eb: changed icon `cross-stroke` in size `L`
- 7c2a399eb: changed icon `cross-stroke` in size `M`
- 7c2a399eb: changed icon `cross-stroke` in size `S`
- 7c2a399eb: changed icon `crosshairs` in size `L`
- 7c2a399eb: changed icon `crosshairs` in size `M`
- 7c2a399eb: changed icon `datagrid` in size `S`
- 7c2a399eb: changed icon `diverge` in size `L`
- 7c2a399eb: changed icon `double-arrows` in size `L`
- 7c2a399eb: changed icon `empty-space` in size `L`
- 7c2a399eb: changed icon `empty-space` in size `M`
- 7c2a399eb: changed icon `erlenmeyer` in size `S`
- 7c2a399eb: changed icon `exclamation-stroke` in size `L`
- 7c2a399eb: changed icon `exclamation-stroke` in size `M`
- 7c2a399eb: changed icon `exclamation-stroke` in size `S`
- 7c2a399eb: changed icon `export` in size `L`
- 7c2a399eb: changed icon `external-link` in size `L`
- 7c2a399eb: changed icon `filter` in size `S`
- 7c2a399eb: changed icon `flag` in size `S`
- 7c2a399eb: changed icon `folder-closed` in size `L`
- 7c2a399eb: changed icon `folder-closed` in size `M`
- 7c2a399eb: changed icon `folder-closed` in size `S`
- 7c2a399eb: changed icon `folder-opened` in size `M`
- 7c2a399eb: changed icon `folder-shared` in size `L`
- 7c2a399eb: changed icon `generator` in size `M`
- 7c2a399eb: changed icon `group` in size `L`
- 7c2a399eb: changed icon `group` in size `M`
- 7c2a399eb: changed icon `group` in size `S`
- 7c2a399eb: changed icon `hierchical-bottom` in size `L`
- 7c2a399eb: changed icon `hierchical-bottom` in size `M`
- 7c2a399eb: changed icon `hierchical-right` in size `L`
- 7c2a399eb: changed icon `hierchical-right` in size `S`
- 7c2a399eb: changed icon `import` in size `L`
- 7c2a399eb: changed icon `import` in size `S`
- 7c2a399eb: changed icon `information-filled` in size `L`
- 7c2a399eb: changed icon `information-filled` in size `M`
- 7c2a399eb: changed icon `information-stroke` in size `L`
- 7c2a399eb: changed icon `information-stroke` in size `M`
- 7c2a399eb: changed icon `information-stroke` in size `S`
- 7c2a399eb: changed icon `law-hammer` in size `L`
- 7c2a399eb: changed icon `line-chart` in size `L`
- 7c2a399eb: changed icon `line-chart` in size `M`
- 7c2a399eb: changed icon `magnifying-glass` in size `M`
- 7c2a399eb: changed icon `mapper` in size `L`
- 7c2a399eb: changed icon `mapper` in size `M`
- 7c2a399eb: changed icon `micro-chip` in size `M`
- 7c2a399eb: changed icon `minus-filled` in size `L`
- 7c2a399eb: changed icon `minus-filled` in size `M`
- 7c2a399eb: changed icon `minus-stroke` in size `L`
- 7c2a399eb: changed icon `minus-stroke` in size `M`
- 7c2a399eb: changed icon `minus-stroke` in size `S`
- 7c2a399eb: changed icon `network` in size `L`
- 7c2a399eb: changed icon `network` in size `M`
- 7c2a399eb: changed icon `note-pencil` in size `L`
- 7c2a399eb: changed icon `note-pencil` in size `M`
- 7c2a399eb: changed icon `note-pencil` in size `S`
- 7c2a399eb: changed icon `pencil` in size `M`
- 7c2a399eb: changed icon `pencil` in size `S`
- 7c2a399eb: changed icon `pencil` in size `XS`
- 7c2a399eb: changed icon `plus` in size `M`
- 7c2a399eb: changed icon `plus` in size `S`
- 7c2a399eb: changed icon `plus` in size `XS`
- 7c2a399eb: changed icon `plus-filled` in size `L`
- 7c2a399eb: changed icon `plus-filled` in size `M`
- 7c2a399eb: changed icon `plus-stroke` in size `L`
- 7c2a399eb: changed icon `plus-stroke` in size `M`
- 7c2a399eb: changed icon `plus-stroke` in size `S`
- 7c2a399eb: changed icon `promote` in size `M`
- 7c2a399eb: changed icon `puzzle-outline` in size `L`
- 7c2a399eb: changed icon `question-filled` in size `L`
- 7c2a399eb: changed icon `question-filled` in size `M`
- 7c2a399eb: changed icon `question-stroke` in size `L`
- 7c2a399eb: changed icon `question-stroke` in size `M`
- 7c2a399eb: changed icon `refresh` in size `L`
- 7c2a399eb: changed icon `refresh` in size `M`
- 7c2a399eb: changed icon `rows` in size `L`
- 7c2a399eb: changed icon `scissor` in size `M`
- 7c2a399eb: changed icon `share-filled` in size `L`
- 7c2a399eb: changed icon `share-filled` in size `S`
- 7c2a399eb: changed icon `share-left-filled` in size `M`
- 7c2a399eb: changed icon `share-left-filled` in size `S`
- 7c2a399eb: changed icon `share-outline` in size `M`
- 7c2a399eb: changed icon `share-outline` in size `S`
- 7c2a399eb: changed icon `share-right-filled` in size `S`
- 7c2a399eb: changed icon `smiley-angry` in size `L`
- 7c2a399eb: changed icon `smiley-angry` in size `M`
- 7c2a399eb: changed icon `smiley-happy` in size `L`
- 7c2a399eb: changed icon `smiley-happy` in size `M`
- 7c2a399eb: changed icon `smiley-neutral` in size `L`
- 7c2a399eb: changed icon `smiley-neutral` in size `M`
- 7c2a399eb: changed icon `smiley-sad` in size `L`
- 7c2a399eb: changed icon `smiley-sad` in size `M`
- 7c2a399eb: changed icon `smiley-satisfied` in size `L`
- 7c2a399eb: changed icon `smiley-satisfied` in size `M`
- 7c2a399eb: changed icon `sort-za` in size `M`
- 7c2a399eb: changed icon `square-a` in size `L`
- 7c2a399eb: changed icon `square-abc` in size `L`
- 7c2a399eb: changed icon `square-backspace` in size `L`
- 7c2a399eb: changed icon `square-circle` in size `L`
- 7c2a399eb: changed icon `square-circle` in size `M`
- 7c2a399eb: changed icon `square-circle` in size `S`
- 7c2a399eb: changed icon `square-cross` in size `L`
- 7c2a399eb: changed icon `square-curly-braces` in size `L`
- 7c2a399eb: changed icon `stack` in size `M`
- 7c2a399eb: changed icon `star` in size `M`
- 7c2a399eb: changed icon `star` in size `S`
- 7c2a399eb: changed icon `table` in size `S`
- 7c2a399eb: changed icon `tag` in size `L`
- 7c2a399eb: changed icon `test-tube` in size `L`
- 7c2a399eb: changed icon `test-tube` in size `M`
- 7c2a399eb: changed icon `test-tube` in size `S`
- 7c2a399eb: changed icon `tiles` in size `L`
- 7c2a399eb: changed icon `tokens` in size `M`
- 7c2a399eb: changed icon `tokens` in size `S`
- 7c2a399eb: changed icon `triangle-circle` in size `L`
- 7c2a399eb: changed icon `triangle-circle` in size `M`
- 7c2a399eb: changed icon `triangle-circle` in size `S`
- 7c2a399eb: changed icon `ungroup` in size `S`
- 7c2a399eb: changed icon `user` in size `L`
- 7c2a399eb: changed icon `user` in size `M`
- 7c2a399eb: changed icon `user` in size `S`
- 7c2a399eb: changed icon `user` in size `XS`
- 7c2a399eb: changed icon `user-circle` in size `L`
- 7c2a399eb: changed icon `user-circle` in size `M`
- 7c2a399eb: changed icon `user-circle` in size `S`
- 7c2a399eb: changed icon `waves` in size `M`
- 7c2a399eb: changed icon `wheel` in size `L`
- 7c2a399eb: changed icon `wheel` in size `M`
- 7c2a399eb: changed icon `wheel` in size `S`
- 7c2a399eb: changed icon `wheel` in size `XS`
- 7c2a399eb: changed icon `window-arrow` in size `L`
- 7c2a399eb: changed icon `window-arrow` in size `M`
- 7c2a399eb: changed icon `world` in size `L`
- 7c2a399eb: changed icon `world` in size `M`
- 7c2a399eb: changed icon `zoom-lines` in size `M`
- 7c2a399eb: changed icon `zoom-minus` in size `M`
- 7c2a399eb: changed icon `zoom-plus` in size `M`

## 6.48.0

### Minor Changes

- 8b6f3989d: added icon `code` in size `L`
- 8b6f3989d: added icon `code` in size `M`

### Patch Changes

- 8b6f3989d: changed icon `cross` in size `M`
- 8b6f3989d: changed icon `cross` in size `S`
- 8b6f3989d: changed icon `cross` in size `XS`
- 8b6f3989d: changed icon `law-hammer` in size `L`
- 8b6f3989d: changed icon `law-hammer` in size `M`

## 6.47.0

### Minor Changes

- 6944f72fc: added icon `user-group` in size `L`
- 6944f72fc: added icon `user-group` in size `M`

### Patch Changes

- 6944f72fc: changed icon `triangle-circle` in size `L`
- 6944f72fc: changed icon `triangle-circle` in size `M`
- 6944f72fc: changed icon `triangle-circle` in size `S`

## 6.46.0

### Minor Changes

- c584eaaeb: added icon `smiley-neutral` in size `L`
- c584eaaeb: added icon `smiley-neutral` in size `M`
- c584eaaeb: added icon `smiley-sad` in size `L`
- c584eaaeb: added icon `smiley-sad` in size `M`
- c584eaaeb: added icon `smiley-satisfied` in size `L`
- c584eaaeb: added icon `smiley-satisfied` in size `M`

## 6.45.0

### Minor Changes

- 40d5d3fe0: Types and utils are exported outside of main entrypoint

## 6.44.1

### Patch Changes

- 4219dd686: changed icon `between` in size `M`
- 4219dd686: changed icon `between` in size `S`
- 4219dd686: changed icon `contains` in size `M`
- 4219dd686: changed icon `contains` in size `S`
- 4219dd686: changed icon `does-not-contains` in size `M`
- 4219dd686: changed icon `does-not-contains` in size `S`
- 4219dd686: changed icon `ends-with` in size `M`
- 4219dd686: changed icon `ends-with` in size `S`
- 4219dd686: changed icon `equal` in size `M`
- 4219dd686: changed icon `equal` in size `S`
- 4219dd686: changed icon `greater-than` in size `M`
- 4219dd686: changed icon `greater-than` in size `S`
- 4219dd686: changed icon `less-than` in size `M`
- 4219dd686: changed icon `less-than` in size `S`
- 4219dd686: changed icon `not-equal` in size `M`
- 4219dd686: changed icon `not-equal` in size `S`
- 4219dd686: changed icon `regex` in size `M`
- 4219dd686: changed icon `regex` in size `S`
- 4219dd686: changed icon `starts-with` in size `M`
- 4219dd686: changed icon `starts-with` in size `S`

## 6.44.0

### Minor Changes

- 6887f0fcf: added icon `lightbulb` in size `L`
- 6887f0fcf: added icon `lightbulb` in size `M`

## 6.43.0

### Minor Changes

- ffb05ebb8: added icon `exclamation-stroke` in size `L`
- ffb05ebb8: added icon `exclamation-stroke` in size `M`
- ffb05ebb8: added icon `exclamation-stroke` in size `S`

### Patch Changes

- ffb05ebb8: changed icon `less-than` in size `M`
- ffb05ebb8: changed icon `less-than` in size `S`

## 6.42.0

### Minor Changes

- 47b758112: feat(ARCH-482): use React 17 internally and extend react peer dep version

## 6.41.1

### Patch Changes

- 293a4ebd9: feat(icons): expose icons from figma as extra svg sprites

## 6.41.0

### Minor Changes

- 6f68d11f4: Added map icon

## 6.40.0

### Minor Changes

- 800a68fc9: feat(icons): field remover

## 6.39.0

### Minor Changes

- 3bf0f1f18: add applications icon

## 6.38.0

### Minor Changes

- 959a0e21b: Add box.svg

## 6.37.0

### Minor Changes

- c0d9c2c30: New restart icon

### Patch Changes

- 039b85775: chore: upgrade dependencies and align @talend scoped packages to latest

## 6.36.3

### Patch Changes

- 667cd0a50: chore: upgrade dependencies and align @talend scoped packages to latest

## 6.36.2

### Patch Changes

- f1f4ec5bc: fix(workspace-run): package run order

## 6.36.1

### Patch Changes

- 3e9121287: chore(build): order packages on pre-release hook
