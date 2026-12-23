# @talend/react-cmf

## 14.0.0

### Major Changes

- c10de1f: chore(deps): update react-redux from 7.x to 9.3

## 13.0.1

### Patch Changes

- 70afc3b: fix(cmf): only attach the CSRF token header to same-origin requests in the http middleware and sagas (compared with window.location.origin, so a cross-origin <base> element cannot make requests look trusted). Cross-origin APIs that need the token can be listed in `security.CSRFTokenAllowedOrigins`.
- dee6a48: fix(cmf): harden collection update id handling
- Updated dependencies [50b868b]
- Updated dependencies [4d782d1]
  - @talend/utils@3.8.0

## 13.0.0

### Major Changes

- 1065a4a: Upgrade Immutable.js to v5

  ## Breaking Changes
  - **Immutable.js upgraded from v3.8.2 to v5.x**: Consumers depending on Immutable v3 or v4 APIs must update accordingly.
  - **Default import removed**: `import Immutable from 'immutable'` is no longer supported. Use named imports instead (e.g., `import { Map, List, fromJS, isImmutable } from 'immutable'`). All cmf source and expressions modules have been updated accordingly.
  - **`Iterable` removed**: Replace `Immutable.Iterable` checks with `isImmutable()` from `immutable`.
  - **`react-immutable-proptypes` removed**: Custom internal validators replace `ImmutablePropTypes`. No peer-dep on `react-immutable-proptypes` anymore.
  - **`OrderedMap` → `Map`**: `Map` in Immutable v5 preserves insertion order, making `OrderedMap` redundant. All internal usage has been updated.

  See the [migration guide](../docs/breaking-change-immutable-v5.md) for full details and upgrade instructions.

## 12.2.4

### Patch Changes

- 38153a0: chore: Use `oxlint` instead of `eslint`
- Updated dependencies [38153a0]
  - @talend/utils@3.7.3
  - @talend/scripts-cmf@1.8.3

## 12.2.3

### Patch Changes

- 685d45a: fix: cwe-407 update immutable
- 00ac57c: fix: add missing `@testing-library/jest-dom` devDependency used by tests

## 12.2.2

### Patch Changes

- 1b28ef5: chore: move devDeps at the repository level, review build, test lint.\
- Updated dependencies [1b28ef5]
  - @talend/scripts-cmf@1.8.2
  - @talend/utils@3.7.2

## 12.2.1

### Patch Changes

- 4408b98: chore: upgrade dependencies

## 12.2.0

### Minor Changes

- 5d7e74e: Upgrade path-to-regexp to fix CVE
  Reintroduce react-cmf unit tests

## 12.1.1

### Patch Changes

- 6181519: chore: update eslint 10
- Updated dependencies [6181519]
  - @talend/scripts-cmf@1.8.1
  - @talend/utils@3.7.1

## 12.1.0

### Minor Changes

- c1eae85: Update eslint to v9 + update config

### Patch Changes

- faebbb7: fix: update serialize-javascripts deps
- Updated dependencies [c1eae85]
- Updated dependencies [faebbb7]
  - @talend/scripts-cmf@1.8.0
  - @talend/utils@3.7.0

## 12.0.0

### Major Changes

- 18e73d1: chore: move from sass to css
- 16703c7: chore: drop UMD format

### Minor Changes

- bb95e38: Fix CVE's by upgrading sq to v6.14.1, tar to 7.5.4 and eslint to 9.39.2

### Patch Changes

- ecbfee8: fix: check if window is defined
- Updated dependencies [bb95e38]
  - @talend/scripts-cmf@1.7.0
  - @talend/utils@3.6.0

## 11.1.0

### Minor Changes

- ed37213: Update dependencies

### Patch Changes

- Updated dependencies [ed37213]
  - @talend/scripts-cmf@1.6.0
  - @talend/utils@3.5.0

## 11.0.2

### Patch Changes

- de6ae38: Bump dependencies
- Updated dependencies [de6ae38]
  - @talend/scripts-cmf@1.3.2
  - @talend/utils@3.2.5

## 11.0.1

### Patch Changes

- 4f5cc5c: Bump security CVE
- Updated dependencies [4f5cc5c]
  - @talend/utils@3.2.4
  - @talend/scripts-cmf@1.3.1

## 11.0.0

### Major Changes

- 816bb91: BREAKING CHANGE: Upgraded path-to-regexp from 3.x to 8.x

  This upgrade was necessary to resolve security vulnerabilities. The new version introduces two breaking changes that require updates to your application:
  1. Optional Path Parameter Syntax Change
  - Old syntax: `/resources/:id?`
  - New syntax: `/resources{/id}`

  This change is required because in path-to-regexp 8.x, the `?` character is reserved for query parameters and will throw a parsing error when used at the end of a path. 2. Root Path Matching Behavior Change
  - In v3.x, root path `/` would match any path starting with `/`
  - In v8.x, root path `/` only matches exactly `/`
  - To match both root and child paths, use the wildcard pattern `/{*path}`

  Example migration:

  ```javascript
  // Before
  const routes = {
  	'/': rootSaga,
  	'/resources/:id?': resourceSaga,
  };

  // After
  const routes = {
  	'/{*path}': rootSaga, // if you want to match all routes
  	'/resources{/id}': resourceSaga,
  };
  ```

  For more details about path matching and troubleshooting, see [path-to-regexp documentation](https://github.com/pillarjs/path-to-regexp#errors).

## 10.1.1

### Patch Changes

- e2d8899: Revert: upgrade path-to-regexp

## 10.1.0

### Minor Changes

- ea14b87: Fix Dependabot alerts

## 10.0.2

### Patch Changes

- c3b6358: docs: update links from surge to github.io

## 10.0.1

### Patch Changes

- f321a0d: Remove unused tsconfig.esm.json (initially added to use TSC but we stay with babel at the end)
- Updated dependencies [f321a0d]
  - @talend/utils@3.2.2

## 10.0.0

### Major Changes

- c3750a1: chore: upgrade dependencies

  Major upgrade for all packages that have a peerDependency on react or react-dom. Those packages now ask for react@18 and react-dom@18.

### Patch Changes

- Updated dependencies [c3750a1]
  - @talend/scripts-cmf@1.3.0
  - @talend/utils@3.2.0

## 9.1.0

### Minor Changes

- 3bd16fc: Add support to ESM

### Patch Changes

- Updated dependencies [3bd16fc]
  - @talend/utils@3.1.0

## 9.0.0

### Major Changes

- e48ae5f: chore(TMC-27581): security issue in redux storage decorator filter

## 8.4.2

### Patch Changes

- d332ab1: Fix imports and typing

## 8.4.1

### Patch Changes

- 1abc22f: chore: upgrade dependencies
- Updated dependencies [1abc22f]
  - @talend/scripts-cmf@1.2.4
  - @talend/utils@3.0.4

## 8.4.0

### Minor Changes

- 9568363: Use include instead of same-origin in the credentials option of fetch.

## 8.3.3

### Patch Changes

- Updated dependencies [922e3eb]
  - @talend/utils@3.0.0

## 8.3.2

### Patch Changes

- 19c3c59: Add missing dependency: commander
- Updated dependencies [19c3c59]
  - @talend/scripts-cmf@1.2.3

## 8.3.1

### Patch Changes

- c468f2f: chore: upgrade dependencies
- Updated dependencies [c468f2f]
  - @talend/scripts-cmf@1.2.2

## 8.3.0

### Minor Changes

- c508840d1: fix(): Fix security issue on regular expression

### Patch Changes

- 795a12e2d: fix: withoutHOC regex

  report says Polynomial regular expression used on uncontrolled data

## 8.2.0

### Minor Changes

- b9cc5b097: Fix lint issues

### Patch Changes

- Updated dependencies [b9cc5b097]
  - @talend/utils@2.8.0

## 8.1.0

### Minor Changes

- 3f9c8a7bb: update babel config to use babel.config.js instead of .babelrc.json
  add missing deps
  fix import of scripts-config-jest

## 8.0.0

### Major Changes

- 96d688489: React: Upgrade to react 18 and @types/react 18

## 7.3.0

### Minor Changes

- ae37dc329: feat: update peerDependencies to accept react-18

## 7.2.0

### Minor Changes

- f47e34dd0: feat: provide API for react testing library

### Patch Changes

- 616601fda: chore: clean unnecessary react imports after React v17

  removed by running script `npx react-codemod update-react-imports`

  see doc https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html#removing-unused-react-imports

## 7.1.4

### Patch Changes

- f0a97113e: chore: remove uuid dependencies. use randomUUID from @talend/utils
- Updated dependencies [f0a97113e]
  - @talend/utils@2.5.0

## 7.1.3

### Patch Changes

- 6daf0e5dc: Sentry: capture exceptions caught by ErrorBoundary

## 7.1.2

### Patch Changes

- b6b13031f: fix: move scripts to dedicated package to avoid circular deps

## 7.1.1

### Patch Changes

- 1770e701b: fix: include peerDependencies in UMD manifest

## 7.1.0

### Minor Changes

- 47b758112: feat(ARCH-482): use React 17 internally and extend react peer dep version

## 7.0.2

### Patch Changes

- 5a9aa8718: fix(cmf): catch uncaught error in http error handling

## 7.0.1

### Patch Changes

- 618951c8b: chore(deps): auto update for maintenance purpose
- f5e3a7ead: Inject display error in case the component is not found

## 7.0.0

### Major Changes

- 593026b37: Redux major upgrade with saga

* upgrade redux and redux-saga dependencies
* pass cmfConnect Container has a function using new style context
* update all cmf tests
* add forwardRef support
* add API to make tests easier to migrate
* update all sagas and tests according to the breaking changes
* update storybook cmf plugin
* add useCMFContext hook to return get the context with store and registry as before (for compatibility purpose of business code)
* rewrite List container as a function (needed to have full context)
* rewrite Notification container as function

So yes you can t use multiple contextTypes as for now. So all components using this must be re written as function and can use useCMFContext to access a context object.

**Breaking changes**

- update the package.json to align dependencies
  - up redux-saga: from 0.x to 1.x
  - up react-redux: from 5.x to 7.x
  - add "@redux-saga/testing-utils": "^1.1.3", for testing sagas purpose
  - up redux-batched-actions: from 0.2.0 to 0.5.0

- `yarn list --pattern redux` output is flat
- `yarn test command` is ok else fix them
- changeset has been added with major release on concerned packages
- peer dependencies are aligned with dev dependencies
- publish release on verdaccio is working

Links to consider:

- https://github.com/reduxjs/redux/releases/tag/v4.0.0
- https://github.com/redux-saga/redux-saga/releases/tag/v1.0.0
- https://github.com/reduxjs/react-redux/releases/tag/v6.0.0
- https://github.com/reduxjs/react-redux/releases/tag/v7.0.1

Tests

Most of tests of containers need to be updated. We have used the cmf mock to add a new API.
It works also with shallow if you have provided a context, please use `getEnzymeOption`.

```diff
-mount(<Container acks={Map()} />, { context: { registry } });
+mount(<Container acks={Map()} />, mock.Provider.getEnzymeOption({ registry }));
```

Saga setup import for test has changed

```diff
-import { createMockTask } from 'redux-saga/utils';
+import { createMockTask } from '@redux-saga/testing-utils';
```

Saga returns values has changed, it was result.value[TYPE].attr, it is now result.value.payload.attr and result.value.type

```diff
const result = generator.next();
-expect(result.value.FORK.args[1]).toEqual({
+expect(result.value.payload.args[1]).toEqual({
```

Saga delay import has moved from root to effect

```diff
-import { delay } from 'redux-saga';
+import { delay } from 'redux-saga/effects';
```

**react-bootstrap cmfConnected**

if you are in the case where react-bootstrap has been cmfConnect, please consider this fix:

```diff
import * as bootstrap from 'react-bootstrap';

const components = Object.keys(bootstrap).reduce((acc, key) => {
        if (!acc[key] && typeof bootstrap[key] === 'function') {
                const options = {};
+               if (key === 'DropdownButton') {
+                       options.forwardRef = true;
+               }
                if (!bootstrap[key].displayName) {
                        bootstrap[key].displayName = key;
                }
```

The change is cmfConnected components are now pure function and from the [doc](https://reactjs.org/docs/refs-and-the-dom.html#accessing-refs):
**You may not use the `ref` attribute on function components** because they don’t have instances.

## 6.39.1

### Patch Changes

- 86f208189: chore: upgrade dependencies and align @talend scoped packages to latest

## 6.39.0

### Minor Changes

- b252ea199: feat: Add Saga component

## 6.38.5

### Patch Changes

- 039b85775: chore: upgrade dependencies and align @talend scoped packages to latest

## 6.38.4

### Patch Changes

- 667cd0a50: chore: upgrade dependencies and align @talend scoped packages to latest

## 6.38.3

### Patch Changes

- f1f4ec5bc: fix(workspace-run): package run order

## 6.38.2

### Patch Changes

- 3e9121287: chore(build): order packages on pre-release hook

## 6.38.1

### Patch Changes

- 0bd4c26f8: Fix pre-release script: remove display=none option

## 6.38.0

### Minor Changes

- c99784e64: Add options to bootstrap CMF without call dom rendering

## 6.37.0

### Minor Changes

- b6746b19c: Remove sentry integration
