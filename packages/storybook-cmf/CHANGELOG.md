# @talend/react-storybook-cmf

## 15.0.0

### Major Changes

- c10de1f: chore(deps): update react-redux from 7.x to 9.3

### Patch Changes

- Updated dependencies [c10de1f]
  - @talend/react-cmf@14.0.0

## 14.0.0

### Major Changes

- 78ffaec: Upgrade the repository Storybook configuration and development dependencies to the published Storybook 11 release candidate.

  `@talend/react-storybook-cmf` now requires Storybook `11.0.0-rc.1` in its peer dependencies instead of Storybook 10. This is a breaking compatibility change for consumers that still use Storybook 10. Other published packages in this migration only update Storybook development tooling and do not change public Storybook peer requirements.

## 13.0.1

### Patch Changes

- 99b74ca: chore(deps): bump storybook from 10.6.1 to 10.6.2

## 13.0.0

### Major Changes

- 1065a4a: Bump major: depends on @talend/react-cmf (peer dependency) which upgrades Immutable.js to v5 (breaking change).

  See the [migration guide](../docs/breaking-change-immutable-v5.md) for full details and upgrade instructions.

### Patch Changes

- Updated dependencies [1065a4a]
  - @talend/react-cmf@13.0.0

## 12.1.3

### Patch Changes

- 38153a0: chore: Use `oxlint` instead of `eslint`

## 12.1.2

### Patch Changes

- 1b28ef5: chore: move devDeps at the repository level, review build, test lint.\

## 12.1.1

### Patch Changes

- 6181519: chore: update eslint 10

## 12.1.0

### Minor Changes

- c1eae85: Update eslint to v9 + update config

## 12.0.0

### Major Changes

- a525026: No breaking in terms of API but may be some side effect in your config (like storybook) that can break your test or your build.
- ecbfee8: feat: update to storybook 10

### Minor Changes

- bb95e38: Fix CVE's by upgrading sq to v6.14.1, tar to 7.5.4 and eslint to 9.39.2

### Patch Changes

- Updated dependencies [bb95e38]
- Updated dependencies [ecbfee8]
- Updated dependencies [18e73d1]
- Updated dependencies [16703c7]
  - @talend/react-cmf@12.0.0

## 11.1.0

### Minor Changes

- ed37213: Update dependencies

## 11.0.2

### Patch Changes

- de6ae38: Bump dependencies

## 11.0.1

### Patch Changes

- 4f5cc5c: Bump security CVE

## 11.0.0

### Patch Changes

- Updated dependencies [816bb91]
  - @talend/react-cmf@11.0.0

## 10.0.0

### Major Changes

- c3750a1: chore: upgrade dependencies

  Major upgrade for all packages that have a peerDependency on react or react-dom. Those packages now ask for react@18 and react-dom@18.

### Patch Changes

- Updated dependencies [c3750a1]
  - @talend/react-cmf@10.0.0

## 9.0.0

### Patch Changes

- Updated dependencies [e48ae5f]
  - @talend/react-cmf@9.0.0

## 8.2.2

### Patch Changes

- 1abc22f: chore: upgrade dependencies

## 8.2.1

### Patch Changes

- c468f2f: chore: upgrade dependencies

## 8.2.0

### Minor Changes

- b9cc5b097: Add missing deps

## 8.1.0

### Minor Changes

- 3f9c8a7bb: update babel config to use babel.config.js instead of .babelrc.json
  add missing deps

## 8.0.0

### Major Changes

- 96d688489: React: Upgrade to react 18 and @types/react 18

### Patch Changes

- Updated dependencies [96d688489]
  - @talend/react-cmf@8.0.0

## 7.2.0

### Minor Changes

- ae37dc329: feat: update peerDependencies to accept react-18

## 7.1.1

### Patch Changes

- 616601fda: chore: clean unnecessary react imports after React v17

  removed by running script `npx react-codemod update-react-imports`

  see doc https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html#removing-unused-react-imports

## 7.1.0

### Minor Changes

- 47b758112: feat(ARCH-482): use React 17 internally and extend react peer dep version

## 7.0.2

### Patch Changes

- 275c25ee0: chore(dependencies): auto update for maintenance purpose

  ```diff
  -    "@storybook/addons": "^6.4.14"
  +    "@storybook/addons": "^6.4.17"
  ```

## 7.0.1

### Patch Changes

- 618951c8b: chore(deps): auto update for maintenance purpose

## 7.0.0

### Major Changes

- 593026b37: Redux major upgrade with saga

### Patch Changes

- Updated dependencies [593026b37]
  - @talend/react-cmf@7.0.0

## 6.36.6

### Patch Changes

- 86f208189: chore: upgrade dependencies and align @talend scoped packages to latest

## 6.36.5

### Patch Changes

- 4c0cbc41f: chore: upgrade deps

## 6.36.4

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
