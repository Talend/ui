# @talend/scripts-config-storybook-lib

## 8.0.0

### Major Changes

- 3132691: Upgrade `react-virtualized` to 10.0.2 and migrate virtualized lists, tables, trees, enumeration, and lazy-loading components to the v10 API.

  Breaking migration: `react-virtualized` 10 removes `AutoSizer`, the `scrollToIndex`/`scrollToAlignment` controlled props, deep-package imports, the separate DefinitelyTyped dependency, and the legacy UMD export. `AutoSizer` now comes from `react-virtualized-auto-sizer` and uses `renderProp` instead of function children; its dimensions can be `undefined` until measured. Guard virtualized list rendering until required dimensions are available, or use an explicit default height where appropriate. Replace controlled scroll props with ref methods such as `listRef.current?.scrollToRow({ index, align })`. Update mocks and do not rely on removed UMD or DefinitelyTyped surfaces.

### Patch Changes

- ec9eaf5: Update Vite from 7.3.8 to 8.4.4 (and @vitejs/plugin-react to 6.3.1). Build config moves from `rollupOptions` to `rolldownOptions`, and the react-virtualized pre-bundling fix is now a Rolldown plugin instead of `esbuild-plugin-react-virtualized`.
- edb651a: Update Vite from 7.3.7 to 7.3.8.
- Updated dependencies [942e3d7]
- Updated dependencies [f481a76]
- Updated dependencies [c10de1f]
- Updated dependencies [3132691]
- Updated dependencies [ec9eaf5]
- Updated dependencies [edb651a]
- Updated dependencies [edb651a]
  - @talend/icons@8.0.6
  - @talend/design-system@15.0.0
  - @talend/react-cmf@14.0.0
  - @talend/bootstrap-theme@10.1.6

## 7.0.3

### Patch Changes

- 78ffaec: Upgrade the repository Storybook configuration and development dependencies to the published Storybook 11 release candidate.

  `@talend/react-storybook-cmf` now requires Storybook `11.0.0-rc.1` in its peer dependencies instead of Storybook 10. This is a breaking compatibility change for consumers that still use Storybook 10. Other published packages in this migration only update Storybook development tooling and do not change public Storybook peer requirements.

- Updated dependencies [46e0978]
- Updated dependencies [1ca42eb]
- Updated dependencies [68cfad6]
- Updated dependencies [b82c034]
- Updated dependencies [78ffaec]
  - @talend/design-system@14.0.1
  - @talend/icons@8.0.5

## 7.0.2

### Patch Changes

- 99b74ca: chore(deps): bump storybook from 10.6.1 to 10.6.2

## 7.0.1

### Patch Changes

- Updated dependencies [a63adde]
- Updated dependencies [b9468a0]
- Updated dependencies [b9468a0]
  - @talend/bootstrap-theme@10.1.5
  - @talend/design-system@14.0.0

## 7.0.0

### Major Changes

- 1065a4a: Bump major: depends on @talend/react-cmf which upgrades Immutable.js to v5 (breaking change).

  See the [migration guide](../docs/breaking-change-immutable-v5.md) for full details and upgrade instructions.

### Patch Changes

- Updated dependencies [1065a4a]
  - @talend/react-cmf@13.0.0

## 6.1.4

### Patch Changes

- 7fe814a: chore: upgrade i18next to ^26.4.2, react-i18next to ^17.0.15 and i18next-http-backend to ^4.0.2
- Updated dependencies [7fe814a]
  - @talend/design-system@13.0.0

## 6.1.3

### Patch Changes

- 38153a0: chore: Use `oxlint` instead of `eslint`
- f37b22b: fix: msw setup
- Updated dependencies [38153a0]
  - @talend/react-cmf@12.2.4
  - @talend/design-system@12.1.5
  - @talend/bootstrap-theme@10.1.4

## 6.1.2

### Patch Changes

- 1b28ef5: chore: move devDeps at the repository level, review build, test lint.\
- Updated dependencies [1b28ef5]
  - @talend/design-system@12.1.3
  - @talend/icons@8.0.2
  - @talend/bootstrap-theme@10.1.3
  - @talend/react-cmf@12.2.2

## 6.1.1

### Patch Changes

- 6181519: chore: update eslint 10
- Updated dependencies [6181519]
  - @talend/design-system@12.1.1
  - @talend/bootstrap-theme@10.1.1
  - @talend/react-cmf@12.1.1

## 6.1.0

### Minor Changes

- c1eae85: Update eslint to v9 + update config

### Patch Changes

- Updated dependencies [c1eae85]
- Updated dependencies [faebbb7]
- Updated dependencies [b8c0bc6]
  - @talend/design-system@12.1.0
  - @talend/bootstrap-theme@10.1.0
  - @talend/react-cmf@12.1.0

## 6.0.2

### Patch Changes

- fix: need re-release after CI to not build package on release

## 6.0.1

### Patch Changes

- 6f4036e: fix: update template of msw

## 6.0.0

### Major Changes

- ecbfee8: feat: migrate to storybook 10
- 16703c7: chore: drop UMD format

### Minor Changes

- bb95e38: Fix CVE's by upgrading sq to v6.14.1, tar to 7.5.4 and eslint to 9.39.2

### Patch Changes

- 53e97a0: chore: upgrade dependencies
- Updated dependencies [ecbfee8]
- Updated dependencies [bb95e38]
- Updated dependencies [ecbfee8]
- Updated dependencies [1d3bb12]
- Updated dependencies [18e73d1]
- Updated dependencies [53e97a0]
- Updated dependencies [16703c7]
  - @talend/icons@8.0.0
  - @talend/design-system@12.0.0
  - @talend/bootstrap-theme@10.0.0
  - @talend/react-cmf@12.0.0
