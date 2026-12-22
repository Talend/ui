# @talend/storybook-docs

## 3.2.3

### Patch Changes

- 78ffaec: Upgrade the repository Storybook configuration and development dependencies to the published Storybook 11 release candidate.

  `@talend/react-storybook-cmf` now requires Storybook `11.0.0-rc.1` in its peer dependencies instead of Storybook 10. This is a breaking compatibility change for consumers that still use Storybook 10. Other published packages in this migration only update Storybook development tooling and do not change public Storybook peer requirements.

## 3.2.2

### Patch Changes

- 99b74ca: chore(deps): bump storybook from 10.6.1 to 10.6.2
- Updated dependencies [fdedd8b]
  - @talend/design-tokens@4.1.7

## 3.2.1

### Patch Changes

- a4c88c6: chore: drop sass and sass-loader deps unused

## 3.2.0

### Minor Changes

- ef6b004: chore: remove all Figma integrations and references

  - Deleted `FigmaImage`, `FigmaIframe` and `FigmaContext` components from `@talend/storybook-docs`, along with their `@figma/rest-api-spec` devDependency.
  - Removed the `figma` status type/badge from the component status overview (`StatusType`, `Statuses`, `status.json` in both `design-system` and `design-docs`).
  - Removed the `## Zoning` sections and Figma embeds from all Design System MDX stories and from `DOCTEMPLATE.md`.
  - Removed Figma links/mentions from docs prose (`GettingStarted.mdx`, `Principles.mdx`, `SizedIcon.mdx`, `A-About.mdx`, `design-tokens/README.md`, `CONTRIBUTING.md`).
  - Deleted the Figma-asset caching service worker (`design-system/static/sw.js`).
  - Deleted the `.github/workflows/icons.yml` workflow that downloaded icons from Figma via `@talend/figma-icons-downloader`.

  No functional change for component consumers; this is a documentation/tooling cleanup to drop the Figma dependency end-to-end.

### Patch Changes

- Updated dependencies [ef6b004]
- Updated dependencies [ea2fe26]
  - @talend/design-tokens@4.1.6

## 3.1.4

### Patch Changes

- 38153a0: chore: Use `oxlint` instead of `eslint`
- Updated dependencies [38153a0]
  - @talend/design-tokens@4.1.5

## 3.1.3

### Patch Changes

- 00ac57c: fix: add missing dev deps (`@storybook/addon-docs`, `react-use`) used by these packages
- Updated dependencies [e52b3e1]
  - @talend/design-tokens@4.1.4

## 3.1.2

### Patch Changes

- 1b28ef5: chore: move devDeps at the repository level, review build, test lint.\
- Updated dependencies [1b28ef5]
  - @talend/design-tokens@4.1.3

## 3.1.1

### Patch Changes

- 6181519: chore: update eslint 10
- Updated dependencies [6181519]
  - @talend/design-tokens@4.1.1

## 3.1.0

### Minor Changes

- c1eae85: Update eslint to v9 + update config

### Patch Changes

- Updated dependencies [c1eae85]
  - @talend/design-tokens@4.1.0

## 3.0.0

### Major Changes

- ecbfee8: feat: migrate to storybook 10
- 18e73d1: chore: move from sass to css
- 16703c7: chore: drop UMD format

### Minor Changes

- bb95e38: Fix CVE's by upgrading sq to v6.14.1, tar to 7.5.4 and eslint to 9.39.2

### Patch Changes

- 1d3bb12: chore: update storybook
- 53e97a0: chore: upgrade dependencies
- Updated dependencies [bb95e38]
- Updated dependencies [18e73d1]
- Updated dependencies [16703c7]
  - @talend/design-tokens@4.0.0

## 2.8.0

### Minor Changes

- ed37213: Update dependencies

### Patch Changes

- Updated dependencies [ed37213]
  - @talend/design-tokens@3.5.0

## 2.7.0

### Minor Changes

- 3a513cb: Update deps

## 2.6.0

### Minor Changes

- 00e4dde: Bump deps and set RHF to latest with caret

## 2.5.5

### Patch Changes

- ae979f0: Bump dependencies
- d91656d: Bump webpack-cli@6.0.1

## 2.5.4

### Patch Changes

- 4f5cc5c: Bump security CVE
- Updated dependencies [4f5cc5c]
  - @talend/design-tokens@3.4.4

## 2.5.3

### Patch Changes

- e75031c: fix(TMC-5881/ds): revert wrapping reset into css layer

## 2.5.2

### Patch Changes

- 760db2b: fix: wrap reset css into reset layer

## 2.5.1

### Patch Changes

- 71a6433: fix: update postcss

## 2.5.0

### Minor Changes

- c3750a1: chore: upgrade dependencies

  Major upgrade for all packages that have a peerDependency on react or react-dom. Those packages now ask for react@18 and react-dom@18.

### Patch Changes

- Updated dependencies [c3750a1]
  - @talend/design-tokens@3.4.0

## 2.4.3

### Patch Changes

- 3bd16fc: Make it compatible with ESM
- Updated dependencies [3bd16fc]
- Updated dependencies [d053412]
- Updated dependencies [9b66a09]
  - @talend/design-tokens@3.3.0

## 2.4.2

### Patch Changes

- a10f800: Fix: remove tilde for @use in sass files
- f546896: Fix: improve call of use in sass files + fix ts lint

## 2.4.1

### Patch Changes

- 1abc22f: chore: upgrade dependencies
- Updated dependencies [1abc22f]
  - @talend/design-tokens@3.1.1

## 2.4.0

### Minor Changes

- 9568363: Use include instead of same-origin in the credentials option of fetch.

### Patch Changes

- Updated dependencies [9568363]
  - @talend/design-tokens@3.1.0

## 2.3.1

### Patch Changes

- Updated dependencies [b1c72a1]
  - @talend/design-tokens@3.0.0

## 2.3.0

### Minor Changes

- b2d93a4: feat: add @qlik-light theme

### Patch Changes

- Updated dependencies [b2d93a4]
  - @talend/design-tokens@2.11.0

## 2.2.1

### Patch Changes

- c468f2f: chore: upgrade dependencies
- 6c2df2b: Upgrade dependencies using talend-scripts upgrade:deps
- Updated dependencies [c468f2f]
  - @talend/design-tokens@2.10.1

## 2.2.0

### Minor Changes

- b9cc5b097: Add missing deps and fix lint issues

### Patch Changes

- Updated dependencies [b9cc5b097]
  - @talend/design-tokens@2.10.0

## 2.1.0

### Minor Changes

- 3f9c8a7bb: update babel config to use babel.config.js instead of .babelrc.json
  add missing deps
  remove ref to design-system and icons(circular dep)
  adapt code for pnpm

## 2.0.0

### Patch Changes

- Updated dependencies [96d688489]
- Updated dependencies [9a0732ec5]
- Updated dependencies [9a0732ec5]
- Updated dependencies [bacaa4b31]
- Updated dependencies [4044f6198]
- Updated dependencies [9a0732ec5]
  - @talend/design-system@8.0.0
  - @talend/icons@7.0.0

## 1.2.0

### Minor Changes

- 3b058ef7d: feat: add most of the design-system docs components

### Patch Changes

- Updated dependencies [3b058ef7d]
  - @talend/design-system@7.15.1

## 1.1.6

### Patch Changes

- 616601fda: chore: clean unnecessary react imports after React v17

  removed by running script `npx react-codemod update-react-imports`

  see doc https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html#removing-unused-react-imports

- Updated dependencies [616601fda]
- Updated dependencies [285efb74a]
  - @talend/design-system@7.7.1
  - @talend/design-tokens@2.7.3

## 1.1.5

### Patch Changes

- Updated dependencies [a23396460]
- Updated dependencies [ee9b1daf6]
  - @talend/design-system@7.0.0

## 1.1.4

### Patch Changes

- Updated dependencies [e802df9c3]
- Updated dependencies [69f09a921]
- Updated dependencies [ac7bfe557]
  - @talend/design-system@6.0.0

## 1.1.3

### Patch Changes

- 3c6f903af: fix(storybook-docs): Remove quotes from cmd arg
- Updated dependencies [e2174b30b]
- Updated dependencies [6fd16be45]
  - @talend/design-system@5.0.1

## 1.1.2

### Patch Changes

- Updated dependencies [eb1708093]
- Updated dependencies [ee45da0c5]
  - @talend/design-system@5.0.0
  - @talend/design-tokens@2.7.1

## 1.1.1

### Patch Changes

- Updated dependencies [617ec14f0]
- Updated dependencies [a99154a7d]
  - @talend/design-system@4.0.0
  - @talend/design-tokens@2.7.0

## 1.1.0

### Minor Changes

- fe220b308: Stylesheets are ready

## 1.0.1

### Patch Changes

- da3e281e0: fix: upgrade ds
