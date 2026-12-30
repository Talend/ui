# Changelog

## 12.0.0

### Major Changes

- c10de1f: chore(deps): update react-redux from 7.x to 9.3

### Patch Changes

- Updated dependencies [c10de1f]
  - @talend/react-cmf@14.0.0
  - @talend/connected-react-router@8.0.0

## 11.0.2

### Patch Changes

- 46e0978: chore(deps): bump react-router from 7.18.4 to 7.18.5
- Updated dependencies [46e0978]
  - @talend/connected-react-router@7.0.1

## 11.0.1

### Patch Changes

- 5bfb1ce: Fix `history.push`/`history.replace` throwing (`Cannot read properties of undefined (reading 'charAt')`) when called with a location object that has no `pathname` (e.g. `history.push({})`) while a `basename` is configured. `prependBasename` now treats a missing/non-string `pathname` as an empty string instead of assuming it is always a string.
- 4c32b14: fix(cmf-router): routerPush / routerReplace and the wrapped history now refuse targets with a scheme (javascript:, https:...) or protocol-relative (//host), only in-app paths are navigated

## 11.0.0

### Major Changes

- b9468a0: Upgrade react-router from 6.3 to 7 and drop the `history` and `react-router-dom` dependencies.

  - `react-router-dom` is removed; `react-router@^7.18.4` is now used directly (`BrowserRouter`, `Link`,
    `useParams`, ... are exported by `react-router` in v7).
  - The exported `history` (`getModule(...).history`) is now created from react-router's
    `UNSAFE_createBrowserHistory`, wrapped to keep the `history` v5 behavior applications relied on:
    - several `listen` callbacks are supported (react-router's own history accepts only one),
    - `back()` / `forward()` are available,
    - the `basename` is still prepended to `push` / `replace`, and the location `state`
      is now forwarded (it was silently dropped before): `push('/foo', state)` and
      `push({ pathname, state })` both work.
  - The public contract is unchanged: `@@router/LOCATION_CHANGE`, `state.router = { location, action }`,
    `cmf.routerPush` / `cmf.routerReplace`, `routerAPI`, `sagaRouter`.
  - Behavior change: location `state` is `null` (not `undefined`) when there is none, like in
    react-router v7. Custom `stateCompareFunction` written for `ConnectedRouter` still receive `undefined`.

  Known issues kept as is (pinned by tests, not changed by this migration):

  - `documentTitle` saga does not follow navigation (reads `payload.pathname` instead of
    `payload.location.pathname`).
  - `getLocation` selectors read `state.routing.locationBeforeTransitions` while the reducer is
    mounted on `state.router`.
  - the message of the `cmf.router.matchPath` `params` error is empty.

### Patch Changes

- Updated dependencies [b9468a0]
  - @talend/connected-react-router@7.0.0

## 10.0.0

### Major Changes

- 1065a4a: Bump major: depends on @talend/react-cmf which upgrades Immutable.js to v5 (breaking change).

  See the [migration guide](../docs/breaking-change-immutable-v5.md) for full details and upgrade instructions.

### Patch Changes

- 1065a4a: Use the `@talend/connected-react-router` fork (supports immutable v5) instead of upstream `connected-react-router`, which pulled immutable v3.
- Updated dependencies [1065a4a]
- Updated dependencies [1065a4a]
  - @talend/react-cmf@13.0.0
  - @talend/connected-react-router@6.9.4

## 9.2.4

### Patch Changes

- 4376f0c: fix: drop window.Talend access as we have moved away from talend-scripts

## 9.2.3

### Patch Changes

- 38153a0: chore: Use `oxlint` instead of `eslint`
- Updated dependencies [38153a0]
  - @talend/react-cmf@12.2.4

## 9.2.2

### Patch Changes

- 1b28ef5: chore: move devDeps at the repository level, review build, test lint.\
- Updated dependencies [1b28ef5]
  - @talend/react-cmf@12.2.2

## 9.2.1

### Patch Changes

- 4408b98: chore: upgrade dependencies
- Updated dependencies [4408b98]
  - @talend/react-cmf@12.2.1

## 9.2.0

### Minor Changes

- 03e7a07: Removed path-to-regexp package

### Patch Changes

- Updated dependencies [5d7e74e]
  - @talend/react-cmf@12.2.0

## 9.1.1

### Patch Changes

- 6181519: chore: update eslint 10
- Updated dependencies [6181519]
  - @talend/react-cmf@12.1.1

## 9.1.0

### Minor Changes

- c1eae85: Update eslint to v9 + update config

### Patch Changes

- Updated dependencies [c1eae85]
- Updated dependencies [faebbb7]
  - @talend/react-cmf@12.1.0

## 9.0.0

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
  - @talend/react-cmf@12.0.0

## 8.1.0

### Minor Changes

- ed37213: Update dependencies

### Patch Changes

- Updated dependencies [ed37213]
  - @talend/react-cmf@11.1.0

## 8.0.3

### Patch Changes

- 5a9e099: fix: add missing repository field

## 8.0.2

### Patch Changes

- de6ae38: Bump dependencies
- Updated dependencies [de6ae38]
  - @talend/react-cmf@11.0.2

## 8.0.1

### Patch Changes

- 4f5cc5c: Bump security CVE
- Updated dependencies [4f5cc5c]
  - @talend/react-cmf@11.0.1

## 8.0.0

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

### Patch Changes

- Updated dependencies [816bb91]
  - @talend/react-cmf@11.0.0

## 7.1.1

### Patch Changes

- e2d8899: Revert: upgrade path-to-regexp
- Updated dependencies [e2d8899]
  - @talend/react-cmf@10.1.1

## 7.1.0

### Minor Changes

- ea14b87: Fix Dependabot alerts

### Patch Changes

- Updated dependencies [ea14b87]
  - @talend/react-cmf@10.1.0

## 7.0.1

### Patch Changes

- f321a0d: Remove unused tsconfig.esm.json (initially added to use TSC but we stay with babel at the end)
- Updated dependencies [f321a0d]
  - @talend/react-cmf@10.0.1

## 7.0.0

### Major Changes

- c3750a1: chore: upgrade dependencies

  Major upgrade for all packages that have a peerDependency on react or react-dom. Those packages now ask for react@18 and react-dom@18.

### Patch Changes

- Updated dependencies [c3750a1]
  - @talend/react-cmf@10.0.0

## 6.2.0

### Minor Changes

- 3bd16fc: Add support to ESM

### Patch Changes

- Updated dependencies [3bd16fc]
  - @talend/react-cmf@9.1.0

## 6.1.3

### Patch Changes

- Updated dependencies [e48ae5f]
  - @talend/react-cmf@9.0.0

## 6.1.2

### Patch Changes

- 1abc22f: chore: upgrade dependencies
- Updated dependencies [1abc22f]
  - @talend/react-cmf@8.4.1

## 6.1.1

### Patch Changes

- c468f2f: chore: upgrade dependencies
- Updated dependencies [c468f2f]
  - @talend/react-cmf@8.3.1

## 6.1.0

### Minor Changes

- 3f9c8a7bb: update babel config to use babel.config.js instead of .babelrc.json
  add missing deps

### Patch Changes

- Updated dependencies [3f9c8a7bb]
  - @talend/react-cmf@8.1.0

## 6.0.0

### Major Changes

- 96d688489: React: Upgrade to react 18 and @types/react 18

### Patch Changes

- Updated dependencies [96d688489]
  - @talend/react-cmf@8.0.0

## 5.3.0

### Minor Changes

- ae37dc329: feat: update peerDependencies to accept react-18

### Patch Changes

- Updated dependencies [ae37dc329]
  - @talend/react-cmf@7.3.0

## 5.2.6

### Patch Changes

- 616601fda: chore: clean unnecessary react imports after React v17

  removed by running script `npx react-codemod update-react-imports`

  see doc https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html#removing-unused-react-imports

- Updated dependencies [616601fda]
- Updated dependencies [f47e34dd0]
  - @talend/react-cmf@7.2.0

## 5.2.5

### Patch Changes

- 3bb657dea: fix: pin react-router to 6.3.0

## 5.2.4

### Patch Changes

- 3996a544b: fix(cmf-router): history listener

## 5.2.3

### Patch Changes

- 09dfb1a54: fix(cmf-router): no history listener unregister on new action

## 5.2.2

### Patch Changes

- 76c0caf5e: fix(cmf-router): wrong convertion from settings to routes for simple parent routes

## 5.2.1

### Patch Changes

- 6efe2d8e5: fix: saga documentTitle do not fail if no routes from config

## 5.2.0

### Minor Changes

- 3be0e2d22: feat(cmf-router): allow to have children when no cmf routes are defined

### Patch Changes

- Updated dependencies [6daf0e5dc]
  - @talend/react-cmf@7.1.3

## 5.1.1

### Patch Changes

- 1770e701b: fix: include peerDependencies in UMD manifest
- Updated dependencies [1770e701b]
  - @talend/react-cmf@7.1.1

## 5.1.0

### Minor Changes

- 47b758112: feat(ARCH-482): use React 17 internally and extend react peer dep version

### Patch Changes

- Updated dependencies [47b758112]
  - @talend/react-cmf@7.1.0

## 5.0.0

### Major Changes

- df182bbd4: Upgrade to react-router v6

  ## Migration (dependencies)
  - Update your package.json to point to `"@talend/react-cmf-router": "^4.0.0"`.
  - Execute yarn install and yarn-deduplicate.
  - yarn list --pattern router should not list `react-router-redux` anymore and all dependencies listed should be flat.

  # Breaking changes (code)

  `onEnter` and `onLeave` hooks are not supported anymore. You can use `React.useEffect` but be carefull as onEnter should be finished before rendering happens so use also a state for that.
  - sagaRouter is deprecated but still works. You can use either
    - use Saga component from `@talend/react-cmf` (prefered way)
    - `saga` props on a cmfConnected component
    - dispatch `cmf.actions.saga.start({saga: 'nameOfRegistredSaga'})` action creator

## 4.0.1

### Patch Changes

- 618951c8b: chore(deps): auto update for maintenance purpose
- Updated dependencies [618951c8b]
- Updated dependencies [f5e3a7ead]
  - @talend/react-cmf@7.0.1

## 4.0.0

### Major Changes

- 593026b37: Redux major upgrade with saga

### Patch Changes

- Updated dependencies [593026b37]
  - @talend/react-cmf@7.0.0

## 3.5.8

### Patch Changes

- 86f208189: chore: upgrade dependencies and align @talend scoped packages to latest
- Updated dependencies [86f208189]
  - @talend/react-cmf@6.39.1

## 3.5.7

### Patch Changes

- 039b85775: chore: upgrade dependencies and align @talend scoped packages to latest
- Updated dependencies [039b85775]
  - @talend/react-cmf@6.38.5

## 3.5.6

### Patch Changes

- 667cd0a50: chore: upgrade dependencies and align @talend scoped packages to latest
- Updated dependencies [667cd0a50]
  - @talend/react-cmf@6.38.4

## 3.5.5

### Patch Changes

- f1f4ec5bc: fix(workspace-run): package run order
- Updated dependencies [f1f4ec5bc]
  - @talend/react-cmf@6.38.3

## 3.5.4

### Patch Changes

- 3e9121287: chore(build): order packages on pre-release hook
- Updated dependencies [3e9121287]
  - @talend/react-cmf@6.38.2

## 3.5.3

### Patch Changes

- 0bd4c26f8: Fix pre-release script: remove display=none option
- Updated dependencies [0bd4c26f8]
  - @talend/react-cmf@6.38.1

## 3.5.2

fix: Update ui-script to remove dependencies which are not part of the package's dependencies but sub dependencies.
