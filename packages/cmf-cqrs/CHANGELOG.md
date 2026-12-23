# @talend/react-cmf-cqrs

## 13.0.2

### Patch Changes

- Updated dependencies [c10de1f]
  - @talend/react-cmf@14.0.0

## 13.0.1

### Patch Changes

- 0530bef: fix(cmf-cqrs): ack action creators only copy expected fields and never let data override the action type
- Updated dependencies [70afc3b]
- Updated dependencies [dee6a48]
- Updated dependencies [50b868b]
- Updated dependencies [4d782d1]
  - @talend/react-cmf@13.0.1
  - @talend/utils@3.8.0

## 13.0.0

### Major Changes

- 1065a4a: Upgrade Immutable.js to v5

  ## Breaking Changes
  - **Immutable.js upgraded from v3.8.2 to v5.x**: Consumers depending on Immutable v3 or v4 APIs must update accordingly.
  - **Default import removed**: `import Immutable from 'immutable'` is no longer supported. Use named imports instead (e.g., `import { Map, List, fromJS, isImmutable } from 'immutable'`).
  - **`react-immutable-proptypes` removed**: Custom internal validators replace `ImmutablePropTypes`. No peer-dep on `react-immutable-proptypes` anymore.

  See the [migration guide](../docs/breaking-change-immutable-v5.md) for full details and upgrade instructions.

### Patch Changes

- Updated dependencies [1065a4a]
  - @talend/react-cmf@13.0.0

## 12.1.4

### Patch Changes

- 38153a0: chore: Use `oxlint` instead of `eslint`
- Updated dependencies [38153a0]
  - @talend/react-cmf@12.2.4
  - @talend/utils@3.7.3

## 12.1.3

### Patch Changes

- 685d45a: fix: cwe-407 update immutable
- 00ac57c: fix: add missing `@testing-library/jest-dom` devDependency used by tests
- Updated dependencies [685d45a]
- Updated dependencies [00ac57c]
  - @talend/react-cmf@12.2.3

## 12.1.2

### Patch Changes

- 1b28ef5: chore: move devDeps at the repository level, review build, test lint.\
- Updated dependencies [1b28ef5]
  - @talend/utils@3.7.2
  - @talend/react-cmf@12.2.2

## 12.1.2

### Patch Changes

- 4408b98: chore: upgrade dependencies
- Updated dependencies [4408b98]
  - @talend/react-cmf@12.2.1

## 12.1.1

### Patch Changes

- 6181519: chore: update eslint 10
- Updated dependencies [6181519]
  - @talend/utils@3.7.1
  - @talend/react-cmf@12.1.1

## 12.1.0

### Minor Changes

- c1eae85: Update eslint to v9 + update config

### Patch Changes

- Updated dependencies [c1eae85]
- Updated dependencies [faebbb7]
  - @talend/utils@3.7.0
  - @talend/react-cmf@12.1.0

## 12.0.0

### Major Changes

- 18e73d1: chore: move from sass to css
- 16703c7: chore: drop UMD format

### Minor Changes

- bb95e38: Fix CVE's by upgrading sq to v6.14.1, tar to 7.5.4 and eslint to 9.39.2

### Patch Changes

- Updated dependencies [bb95e38]
- Updated dependencies [ecbfee8]
- Updated dependencies [18e73d1]
- Updated dependencies [16703c7]
  - @talend/utils@3.6.0
  - @talend/react-cmf@12.0.0

## 11.1.0

### Minor Changes

- ed37213: Update dependencies

### Patch Changes

- Updated dependencies [ed37213]
  - @talend/utils@3.5.0
  - @talend/react-cmf@11.1.0

## 11.0.3

### Patch Changes

- de6ae38: Bump dependencies
- Updated dependencies [de6ae38]
  - @talend/utils@3.2.5
  - @talend/react-cmf@11.0.2

## 11.0.2

### Patch Changes

- 4f5cc5c: Bump security CVE
- Updated dependencies [4f5cc5c]
  - @talend/react-cmf@11.0.1
  - @talend/utils@3.2.4

## 11.0.1

### Patch Changes

- Updated dependencies [816bb91]
  - @talend/react-cmf@11.0.0

## 11.0.0

### Major Changes

- c3750a1: chore: upgrade dependencies

  Major upgrade for all packages that have a peerDependency on react or react-dom. Those packages now ask for react@18 and react-dom@18.

### Patch Changes

- Updated dependencies [c3750a1]
  - @talend/react-cmf@10.0.0
  - @talend/utils@3.2.0

## 10.1.4

### Patch Changes

- Updated dependencies [e48ae5f]
  - @talend/react-cmf@9.0.0

## 10.1.3

### Patch Changes

- 1abc22f: chore: upgrade dependencies
- Updated dependencies [1abc22f]
  - @talend/utils@3.0.4
  - @talend/react-cmf@8.4.1

## 10.1.2

### Patch Changes

- Updated dependencies [922e3eb]
  - @talend/utils@3.0.0
  - @talend/react-cmf@8.3.3

## 10.1.1

### Patch Changes

- c468f2f: chore: upgrade dependencies
- Updated dependencies [c468f2f]
  - @talend/react-cmf@8.3.1

## 10.1.0

### Minor Changes

- 3f9c8a7bb: update babel config to use babel.config.js instead of .babelrc.json
  add missing deps

### Patch Changes

- Updated dependencies [3f9c8a7bb]
  - @talend/react-cmf@8.1.0

## 10.0.0

### Major Changes

- 96d688489: React: Upgrade to react 18 and @types/react 18

### Patch Changes

- Updated dependencies [96d688489]
  - @talend/react-cmf@8.0.0

## 9.0.2

### Patch Changes

- Updated dependencies [8520b05f9]
  - @talend/utils@2.6.0

## 9.0.1

### Patch Changes

- Updated dependencies [20388beea]
  - @talend/utils@2.5.2

## 9.0.0

### Major Changes

- 7cfaae07a: chore: refactor to use new Context API

  rewrite tests using RTL

  ## breaking changes:

  If you are using this component in a test you must wrap it in CMF mock Provider to have redux, registry and router.

  As this provider is set by CMF bootstrap you should have no issue in app.

## 8.1.0

### Minor Changes

- ae37dc329: feat: update peerDependencies to accept react-18

### Patch Changes

- Updated dependencies [ae37dc329]
  - @talend/react-cmf@7.3.0

## 8.0.0

### Major Changes

- f341cb828: feat(cmf-cqrs): allow to pass a filter function to useWebsocket

## 7.2.1

### Patch Changes

- 616601fda: chore: clean unnecessary react imports after React v17

  removed by running script `npx react-codemod update-react-imports`

  see doc https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html#removing-unused-react-imports

- Updated dependencies [616601fda]
- Updated dependencies [f47e34dd0]
  - @talend/react-cmf@7.2.0

## 7.2.0

### Minor Changes

- 47b758112: feat(ARCH-482): use React 17 internally and extend react peer dep version

### Patch Changes

- Updated dependencies [47b758112]
  - @talend/react-cmf@7.1.0

## 7.1.1

### Patch Changes

- dd7db5acf: fix(cmf-cqrs): fix package build

## 7.1.0

### Minor Changes

- dc846fccd: feat(cmf-cqrs): Add usewebsocket hook

## 7.0.1

### Patch Changes

- 275c25ee0: chore(dependencies): auto update for maintenance purpose

  ```diff
  -    "@talend/react-cmf": "^7.0.0"
  +    "@talend/react-cmf": "^7.0.1"
  ```

## 7.0.0

### Major Changes

- 593026b37: Redux major upgrade with saga

### Patch Changes

- Updated dependencies [593026b37]
  - @talend/react-cmf@7.0.0

## 6.36.5

### Patch Changes

- 86f208189: chore: upgrade dependencies and align @talend scoped packages to latest
- Updated dependencies [86f208189]
  - @talend/react-cmf@6.39.1

## 6.36.4

### Patch Changes

- 667cd0a50: chore: upgrade dependencies and align @talend scoped packages to latest
- Updated dependencies [667cd0a50]
  - @talend/react-cmf@6.38.4

## 6.36.3

### Patch Changes

- f1f4ec5bc: fix(workspace-run): package run order
- Updated dependencies [f1f4ec5bc]
  - @talend/react-cmf@6.38.3

## 6.36.2

### Patch Changes

- 3e9121287: chore(build): order packages on pre-release hook
- Updated dependencies [3e9121287]
  - @talend/react-cmf@6.38.2

## 6.36.1

### Patch Changes

- 0bd4c26f8: Fix pre-release script: remove display=none option
- Updated dependencies [0bd4c26f8]
  - @talend/react-cmf@6.38.1
