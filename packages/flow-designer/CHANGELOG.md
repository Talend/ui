# Changelog

## 10.0.0

### Major Changes

- c10de1f: chore(deps): update react-redux from 7.x to 9.3

## 9.0.2

### Patch Changes

- 99c6b24: fix: propagate declaration build errors and restore affected packages
- Updated dependencies [fdedd8b]
  - @talend/design-tokens@4.1.7

## 9.0.1

### Patch Changes

- 180bf8e: fix(flow-designer): harden node selectors against cyclic flow data
- Updated dependencies [ef6b004]
- Updated dependencies [ea2fe26]
  - @talend/design-tokens@4.1.6

## 9.0.0

### Major Changes

- 1065a4a: Upgrade Immutable.js to v5

  ## Breaking Changes
  - **Immutable.js upgraded from v3.8.2 to v5.x**: Consumers depending on Immutable v3 or v4 APIs must update accordingly.
  - **Default import removed**: `import Immutable from 'immutable'` is no longer supported. Use named imports instead (e.g., `import { Map, List, fromJS, isImmutable } from 'immutable'`). Reducers (link, node, port) and renderers (LinksRenderer, NodesRenderer, PortsRenderer) have been updated accordingly.
  - **`Iterable` removed**: Replace `Immutable.Iterable` checks with `isImmutable()` from `immutable`.
  - **`react-immutable-proptypes` removed**: Custom internal validators replace `ImmutablePropTypes`. No peer-dep on `react-immutable-proptypes` anymore.
  - **`OrderedMap` → `Map`**: `Map` in Immutable v5 preserves insertion order, making `OrderedMap` redundant. All internal usage has been updated.

  See the [migration guide](../docs/breaking-change-immutable-v5.md) for full details and upgrade instructions.

## 8.1.6

### Patch Changes

- 7fe814a: chore: upgrade i18next to ^26.4.2, react-i18next to ^17.0.15 and i18next-http-backend to ^4.0.2

## 8.1.5

### Patch Changes

- 38153a0: chore: Use `oxlint` instead of `eslint`
- Updated dependencies [38153a0]
  - @talend/design-tokens@4.1.5

## 8.1.4

### Patch Changes

- 685d45a: fix: cwe-407 update immutable
- Updated dependencies [e52b3e1]
  - @talend/design-tokens@4.1.4

## 8.1.3

### Patch Changes

- 1b28ef5: chore: move devDeps at the repository level, review build, test lint.\
- Updated dependencies [1b28ef5]
  - @talend/design-tokens@4.1.3

## 8.1.2

### Patch Changes

- 4408b98: chore: upgrade dependencies
- Updated dependencies [4408b98]
- Updated dependencies [0a659cc]
  - @talend/design-tokens@4.1.2

## 8.1.1

### Patch Changes

- 6181519: chore: update eslint 10
- Updated dependencies [6181519]
  - @talend/design-tokens@4.1.1

## 8.1.0

### Minor Changes

- c1eae85: Update eslint to v9 + update config

### Patch Changes

- Updated dependencies [c1eae85]
  - @talend/design-tokens@4.1.0

## 8.0.1

### Patch Changes

- 6dcb1da: fix: add missing lib-esm folder

## 8.0.0

### Major Changes

- 18e73d1: chore: move from sass to css
- 16703c7: chore: drop UMD format

### Minor Changes

- bb95e38: Fix CVE's by upgrading sq to v6.14.1, tar to 7.5.4 and eslint to 9.39.2

### Patch Changes

- Updated dependencies [bb95e38]
- Updated dependencies [18e73d1]
- Updated dependencies [16703c7]
  - @talend/design-tokens@4.0.0

## 7.3.0

### Minor Changes

- ed37213: Update dependencies

### Patch Changes

- Updated dependencies [ed37213]
  - @talend/design-tokens@3.5.0

## 7.2.0

### Minor Changes

- 3a513cb: Update deps

## 7.1.0

### Minor Changes

- 00e4dde: Bump deps and set RHF to latest with caret

## 7.0.2

### Patch Changes

- de6ae38: Bump dependencies
- Updated dependencies [de6ae38]
  - @talend/design-tokens@3.4.5

## 7.0.1

### Patch Changes

- 4f5cc5c: Bump security CVE
- Updated dependencies [4f5cc5c]
  - @talend/design-tokens@3.4.4

## 7.0.0

### Major Changes

- c3750a1: chore: upgrade dependencies

  Major upgrade for all packages that have a peerDependency on react or react-dom. Those packages now ask for react@18 and react-dom@18.

### Patch Changes

- Updated dependencies [c3750a1]
  - @talend/design-tokens@3.4.0

## 6.2.1

### Patch Changes

- 1abc22f: chore: upgrade dependencies
- Updated dependencies [1abc22f]
  - @talend/design-tokens@3.1.1

## 6.2.0

### Minor Changes

- 9568363: Use include instead of same-origin in the credentials option of fetch.

### Patch Changes

- Updated dependencies [9568363]
  - @talend/design-tokens@3.1.0

## 6.1.2

### Patch Changes

- Updated dependencies [b1c72a1]
  - @talend/design-tokens@3.0.0

## 6.1.1

### Patch Changes

- c468f2f: chore: upgrade dependencies
- 6c2df2b: Upgrade dependencies using talend-scripts upgrade:deps
- Updated dependencies [c468f2f]
  - @talend/design-tokens@2.10.1

## 6.1.0

### Minor Changes

- b9cc5b097: Add missing deps, fix tsconfig file and fix some lint issue

### Patch Changes

- Updated dependencies [b9cc5b097]
  - @talend/design-tokens@2.10.0

## 6.0.0

### Major Changes

- 96d688489: React: Upgrade to react 18 and @types/react 18
- 4044f6198: ARCH-662 - Bump i18next from v20 to v23 and react-i18next from v11 to v13

## 5.6.0

### Minor Changes

- d583f7639: fix(TFD-15974): Fix calculate port position with portId action

## 5.5.0

### Minor Changes

- 95670ed73: Lighten grid background

## 5.4.0

### Minor Changes

- ae37dc329: feat: update peerDependencies to accept react-18

## 5.3.2

### Patch Changes

- cf697de02: chore: clean React imports to only used properties

## 5.3.1

### Patch Changes

- 616601fda: chore: clean unnecessary react imports after React v17

  removed by running script `npx react-codemod update-react-imports`

  see doc https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html#removing-unused-react-imports

## 5.3.0

### Minor Changes

- b02eb9ef4: feat: upgrade d3 to 7

## 5.2.0

### Minor Changes

- d9dc0701c: Add double click to nodes

## 5.1.0

### Minor Changes

- 47b758112: feat(ARCH-482): use React 17 internally and extend react peer dep version

## 5.0.4

### Patch Changes

- 70f2f3ca2: fix(FlowDesigner): node position

## 5.0.3

### Patch Changes

- bbdddaec1: chore(ARCH-482/FlowDesigner): remove deprecated lifecycle

## 5.0.2

### Patch Changes

- 275c25ee0: fix: add types in package.json for ts project

## 5.0.1

### Patch Changes

- d9fd378ff: fix: handle component position

## 5.0.0

### Major Changes

- 593026b37: Redux major upgrade with saga

## 4.2.4

### Patch Changes

- 86f208189: chore: upgrade dependencies and align @talend scoped packages to latest

## 4.2.3

### Patch Changes

- 039b85775: chore: upgrade dependencies and align @talend scoped packages to latest

## 4.2.2

### Patch Changes

- 798b4b5: re align redux dependencies and prepare auto upgrade PR

## 4.2.1

### Patch Changes

- 99bd1c5: upgrade dependencies
