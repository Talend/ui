# @talend/react-containers

## 16.0.0

### Major Changes

- abbf0fb: chore(react-bootstrap): upgrade react-overlays from 0.9.3 to 5.2.1

  The props and Bootstrap classes of `Modal`, `Overlay`, `OverlayTrigger`, `Tooltip`, `Popover` and `Dropdown` are kept, except for the removals listed below. The rendered DOM changes, which can break snapshots, DOM selectors and custom overlays. This also applies when you use these components through `@talend/react-components`, `@talend/react-containers` or `@talend/react-forms`.

  **Modal: rendered DOM**

  The wrapper `<div role="dialog">` is gone. The backdrop and the dialog are now siblings, directly in the container (`document.body` by default):

  ```diff
  -<div role="dialog">
  -  <div class="fade modal-backdrop in"></div>
  -  <div role="dialog" tabindex="-1" class="fade in modal">...</div>
  -</div>
  +<div class="fade modal-backdrop in"></div>
  +<div role="dialog" aria-modal="true" tabindex="-1" class="fade in modal">...</div>
  ```

  - `aria-modal="true"` is now always set on the dialog.
  - Classes are unchanged: `modal`, `modal-dialog`, `modal-content`, `modal-backdrop`, `fade`, `in`, and `modal-open` on the container.

  **Overlay, OverlayTrigger, Tooltip, Popover: rendered DOM**

  Overlays are now positioned by [Popper](https://popper.js.org/docs/v2/):

  ```diff
  -<div role="tooltip" class="fade in popover top" style="display: block; top: 120px; left: 80px;">
  -  <div class="arrow" style="left: 50%;"></div>
  +<div role="tooltip" class="fade in popover top" data-popper-placement="top" style="display: block; position: absolute; top: 0px; left: 0px; transform: translate(80px, 120px);">
  +  <div class="arrow" style="left: 60px;"></div>
  ```

  - The position is set with `transform`, no longer with `top` / `left`.
  - The arrow offset is in pixels, no longer in percent.
  - `data-popper-placement` is added, and `data-popper-reference-hidden` / `data-popper-escaped` when they apply.
  - Positioning is asynchronous: the overlay first renders with `opacity: 0; pointer-events: none`.
  - The position is updated on scroll and resize while the overlay is open.
  - The target gets `aria-describedby` when the overlay has an `id` and `role="tooltip"`.
  - Classes are unchanged: `tooltip`, `popover`, `arrow`, `tooltip-arrow`, `fade`, `in`, and the placement (`top`, `right`, `bottom`, `left`).

  **Removed**

  - `Modal`: `onEscapeKeyUp`.
  - `Overlay`, `OverlayTrigger`: `shouldUpdatePosition`.
  - Custom overlay elements no longer receive `positionLeft` and `positionTop`.

  **Migration guide**

  1. Update the snapshots that contain a modal, a tooltip or a popover.
  2. In tests, select the dialog itself instead of relying on the wrapper. `getByRole('dialog')` now matches a single element per modal:

     ```diff
     -expect(container.nextSibling).toMatchSnapshot();
     +expect(screen.getByRole('dialog')).toMatchSnapshot();
     ```

  3. In tests, wait for the overlay to be positioned before you interact with it or check its visibility:

     ```js
     await waitFor(() => expect(screen.getByRole('tooltip')).toBeVisible());
     ```

  4. In CSS and end-to-end selectors, replace `[role='dialog'] > .modal-backdrop` and `[role='dialog'] > .modal` with `.modal-backdrop` and `.modal`.
  5. Do not override `transform`, `top` or `left` on an overlay element: Popper needs them. Use `margin` to shift it.
  6. If you pass a custom component to `Overlay` or `OverlayTrigger`, apply the `style` and `className` it receives to its root element:

     ```diff
     -const MyOverlay = ({ positionLeft, positionTop, children }) => (
     -  <div style={{ position: 'absolute', left: positionLeft, top: positionTop }}>{children}</div>
     +const MyOverlay = ({ style, className, children }) => (
     +  <div style={style} className={className}>{children}</div>
      );
     ```

  7. Replace `onEscapeKeyUp` with `onEscapeKeyDown`. Calling `event.preventDefault()` in it now keeps the modal open.
  8. Remove `shouldUpdatePosition`. If the content of an open overlay changes size, dispatch a window `resize` event to reposition it.

- 3132691: Upgrade `react-virtualized` to 10.0.2 and migrate virtualized lists, tables, trees, enumeration, and lazy-loading components to the v10 API.

  Breaking migration: `react-virtualized` 10 removes `AutoSizer`, the `scrollToIndex`/`scrollToAlignment` controlled props, deep-package imports, the separate DefinitelyTyped dependency, and the legacy UMD export. `AutoSizer` now comes from `react-virtualized-auto-sizer` and uses `renderProp` instead of function children; its dimensions can be `undefined` until measured. Guard virtualized list rendering until required dimensions are available, or use an explicit default height where appropriate. Replace controlled scroll props with ref methods such as `listRef.current?.scrollToRow({ index, align })`. Update mocks and do not rely on removed UMD or DefinitelyTyped surfaces.

### Patch Changes

- Updated dependencies [1761c56]
- Updated dependencies [d9bfad2]
- Updated dependencies [a36c954]
- Updated dependencies [abbf0fb]
- Updated dependencies [f481a76]
- Updated dependencies [c10de1f]
- Updated dependencies [3132691]
  - @talend/react-components@22.0.0
  - @talend/react-forms@20.0.0
  - @talend/design-system@15.0.0
  - @talend/react-cmf@14.0.0

## 15.0.2

### Patch Changes

- 78ffaec: Upgrade the repository Storybook configuration and development dependencies to the published Storybook 11 release candidate.

  `@talend/react-storybook-cmf` now requires Storybook `11.0.0-rc.1` in its peer dependencies instead of Storybook 10. This is a breaking compatibility change for consumers that still use Storybook 10. Other published packages in this migration only update Storybook development tooling and do not change public Storybook peer requirements.

- Updated dependencies [5566d97]
- Updated dependencies [46e0978]
- Updated dependencies [57bcb30]
- Updated dependencies [0377fb0]
- Updated dependencies [297e352]
- Updated dependencies [1ca42eb]
- Updated dependencies [4cc58d0]
- Updated dependencies [acc6daf]
- Updated dependencies [68cfad6]
- Updated dependencies [f8512b8]
- Updated dependencies [b82c034]
- Updated dependencies [78ffaec]
  - @talend/react-forms@19.0.2
  - @talend/react-components@21.0.2
  - @talend/design-system@14.0.1

## 15.0.1

### Patch Changes

- f764051: Fix notifications remaining visible after expiration or manual dismissal by matching their stable identifier instead of object identity after Immutable state is converted for rendering.
- Updated dependencies [99c6b24]
- Updated dependencies [db6eee2]
- Updated dependencies [7906e9d]
  - @talend/react-forms@19.0.1
  - @talend/react-components@21.0.1

## 15.0.0

### Major Changes

- 9eac725: chore: bump react-router to v7 from transitive dependencies

### Patch Changes

- Updated dependencies [9eac725]
- Updated dependencies [b9468a0]
- Updated dependencies [a4c88c6]
- Updated dependencies [b9468a0]
- Updated dependencies [b9468a0]
  - @talend/react-forms@19.0.0
  - @talend/design-system@14.0.0
  - @talend/react-components@21.0.0

## 14.0.1

### Patch Changes

- 70afc3b: fix(cmf): only attach the CSRF token header to same-origin requests in the http middleware and sagas (compared with window.location.origin, so a cross-origin <base> element cannot make requests look trusted). Cross-origin APIs that need the token can be listed in `security.CSRFTokenAllowedOrigins`.
- 4e2d3be: fix(containers): harden ComponentForm schema trigger option path handling
- 944ab93: fix(containers): HeaderBar only navigates to http(s) product urls and validates the fetched products
- a18a4c5: fix(containers): harden ComponentForm titleMap key handling
- 50b868b: chore(utils): add shared `isSafeUrl` utility and de-duplicate it across consumers

  `@talend/utils` now exports `isSafeUrl(url)`, which checks that a value is a string
  resolving to an `http(s)` url (same parsing rules as the browser, SSR-safe fallback
  when `document` is unavailable).

  Prior to this fix, `packages/forms/src/UIForm/fields/Text/Text.component.jsx` performed
  no url validation at all: any `link.href` was rendered as-is. The new validation added
  there, along with the already-existing local implementations below, led to the same
  `isSafeUrl` logic being duplicated in three places with slightly different (and in one
  case less robust) implementations:

  - `packages/forms/src/UIForm/utils/url.js` (`isSafeUrl`, SSR-safe) — now re-exports
    `@talend/utils`'s implementation.
  - `packages/forms/src/UIForm/fields/Text/Text.component.jsx` (new local `isSafeUrl`,
    hardcoded `https://localhost` base, not SSR-aware) — now reuses `../../utils/url`.
  - `packages/containers/src/HeaderBar/HeaderBar.sagas.js` (local `isSafeUrl`, used
    `document.baseURI` directly, would throw during SSR) — now imports `isSafeUrl` from
    `@talend/utils` directly.

  Observable behavior changes:

  - `Text` password links: previously any `link.href` value was rendered as-is; now only
    urls resolving to `http(s)` (absolute or relative) are rendered, other hrefs are dropped.
  - `HeaderBar.sagas.js`'s `handleOpenProduct`: previously `document.baseURI` access
    threw during SSR, which was caught and treated as an invalid url (no navigation).
    The shared `isSafeUrl` is SSR-safe and now validates the url correctly; navigation
    itself remains guarded to browser environments only (`window` access is skipped
    during SSR).

- Updated dependencies [a444827]
- Updated dependencies [70afc3b]
- Updated dependencies [dd6421a]
- Updated dependencies [ef6b004]
- Updated dependencies [4694f97]
- Updated dependencies [45d4023]
- Updated dependencies [e2d343d]
- Updated dependencies [dee6a48]
- Updated dependencies [fcf16ab]
- Updated dependencies [c8aff45]
- Updated dependencies [d1dd571]
- Updated dependencies [fa3a364]
- Updated dependencies [50b868b]
- Updated dependencies [56ef1d4]
- Updated dependencies [af19a23]
- Updated dependencies [9af4127]
- Updated dependencies [7ba1620]
- Updated dependencies [9f3551a]
- Updated dependencies [a7b9a34]
- Updated dependencies [adaea0d]
- Updated dependencies [6f8a9f1]
- Updated dependencies [d02fb3d]
- Updated dependencies [50b868b]
- Updated dependencies [4d782d1]
  - @talend/react-forms@18.0.1
  - @talend/react-cmf@13.0.1
  - @talend/react-components@20.0.1
  - @talend/design-system@13.0.2
  - @talend/utils@3.8.0

## 14.0.0

### Major Changes

- 1065a4a: Upgrade Immutable.js to v5

  ## Breaking Changes
  - **Immutable.js upgraded from v3.8.2 to v5.x**: Consumers depending on Immutable v3 or v4 APIs must update accordingly.
  - **Default import removed**: `import Immutable from 'immutable'` is no longer supported. Use named imports instead (e.g., `import { Map, List, fromJS, isImmutable } from 'immutable'`).
  - **`Iterable` removed**: Replace `Immutable.Iterable` checks with `isImmutable()` from `immutable`.
  - **`react-immutable-proptypes` removed**: Custom internal validators replace `ImmutablePropTypes`. No peer-dep on `react-immutable-proptypes` anymore.
  - **`OrderedMap` → `Map`**: `Map` in Immutable v5 preserves insertion order, making `OrderedMap` redundant. All internal usage has been updated.

  See the [migration guide](../docs/breaking-change-immutable-v5.md) for full details and upgrade instructions.

### Patch Changes

- Updated dependencies [1065a4a]
- Updated dependencies [1065a4a]
- Updated dependencies [1065a4a]
  - @talend/react-cmf@13.0.0
  - @talend/react-components@20.0.0
  - @talend/react-forms@18.0.0

## 13.0.0

### Major Changes

- 7fe814a: feat: upgrade i18next to ^26.4.2 and react-i18next to ^17.0.15

  Peer dependencies are updated accordingly: consumers must now provide `i18next` `^26.4.2` and `react-i18next` `^17.0.15`.

### Patch Changes

- Updated dependencies [7fe814a]
  - @talend/design-system@13.0.0
  - @talend/react-components@19.0.0
  - @talend/react-forms@17.0.0

## 12.1.5

### Patch Changes

- 38153a0: chore: Use `oxlint` instead of `eslint`
- Updated dependencies [38153a0]
- Updated dependencies [47c6a81]
  - @talend/react-cmf@12.2.4
  - @talend/react-components@18.1.5
  - @talend/design-system@12.1.5
  - @talend/react-forms@16.1.6
  - @talend/utils@3.7.3

## 12.1.4

### Patch Changes

- 00ac57c: fix: add missing dev deps for testing
- 685d45a: fix: cwe-407 update immutable
- Updated dependencies [e52b3e1]
- Updated dependencies [685d45a]
- Updated dependencies [ce6a03c]
- Updated dependencies [00ac57c]
- Updated dependencies [00ac57c]
- Updated dependencies [9b87959]
  - @talend/design-system@12.1.4
  - @talend/react-components@18.1.4
  - @talend/react-cmf@12.2.3
  - @talend/react-forms@16.1.5

## 12.1.3

### Patch Changes

- 1b28ef5: chore: move devDeps at the repository level, review build, test lint.\
- Updated dependencies [1b28ef5]
  - @talend/design-system@12.1.3
  - @talend/react-components@18.1.3
  - @talend/react-forms@16.1.4
  - @talend/utils@3.7.2
  - @talend/react-cmf@12.2.2

## 12.1.2

### Patch Changes

- 4408b98: chore: upgrade dependencies
- 0a659cc: test: update to use jsx file extension
- Updated dependencies [4408b98]
  - @talend/react-cmf@12.2.1
  - @talend/react-components@18.1.2
  - @talend/design-system@12.1.2
  - @talend/react-forms@16.1.3

## 12.1.1

### Patch Changes

- 6181519: chore: update eslint 10
- Updated dependencies [6181519]
  - @talend/design-system@12.1.1
  - @talend/react-components@18.1.1
  - @talend/react-forms@16.1.1
  - @talend/utils@3.7.1
  - @talend/react-cmf@12.1.1

## 12.1.0

### Minor Changes

- c1eae85: Update eslint to v9 + update config

### Patch Changes

- Updated dependencies [c1eae85]
- Updated dependencies [faebbb7]
- Updated dependencies [b8c0bc6]
  - @talend/design-system@12.1.0
  - @talend/react-components@18.1.0
  - @talend/react-forms@16.1.0
  - @talend/utils@3.7.0
  - @talend/react-cmf@12.1.0

## 12.0.0

### Major Changes

- a525026: No breaking in terms of API but may be some side effect in your config (like storybook) that can break your test or your build.
- 18e73d1: chore: move from sass to css
- 16703c7: chore: drop UMD format

### Minor Changes

- bb95e38: Fix CVE's by upgrading sq to v6.14.1, tar to 7.5.4 and eslint to 9.39.2

### Patch Changes

- ecbfee8: fix: migrate SelectObject scss to css
- 1d3bb12: chore: update storybook
- 53e97a0: chore: upgrade dependencies
- Updated dependencies [ecbfee8]
- Updated dependencies [ecbfee8]
- Updated dependencies [bb95e38]
- Updated dependencies [a525026]
- Updated dependencies [ecbfee8]
- Updated dependencies [1d3bb12]
- Updated dependencies [18e73d1]
- Updated dependencies [ecbfee8]
- Updated dependencies [53e97a0]
- Updated dependencies [16703c7]
  - @talend/react-components@18.0.0
  - @talend/react-forms@16.0.0
  - @talend/design-system@12.0.0
  - @talend/utils@3.6.0
  - @talend/react-cmf@12.0.0

## 11.6.0

### Minor Changes

- ed37213: Update dependencies

### Patch Changes

- Updated dependencies [ed37213]
  - @talend/design-system@11.9.0
  - @talend/react-components@17.6.0
  - @talend/react-forms@15.6.0
  - @talend/utils@3.5.0
  - @talend/react-cmf@11.1.0

## 11.5.0

### Minor Changes

- 3a513cb: Update deps

### Patch Changes

- Updated dependencies [3a513cb]
  - @talend/design-system@11.8.0
  - @talend/react-components@17.5.0
  - @talend/react-forms@15.5.0
  - @talend/utils@3.4.0

## 11.4.1

### Patch Changes

- 2307a5f: chore: remove simplebar
- Updated dependencies [2307a5f]
- Updated dependencies [e469bcf]
  - @talend/react-components@17.4.1
  - @talend/design-system@11.7.1

## 11.4.0

### Minor Changes

- 00e4dde: Bump deps and set RHF to latest with caret

### Patch Changes

- Updated dependencies [00e4dde]
  - @talend/design-system@11.7.0
  - @talend/react-components@17.4.0
  - @talend/react-forms@15.4.0
  - @talend/utils@3.3.0

## 11.3.4

### Patch Changes

- de6ae38: Bump dependencies
- Updated dependencies [de6ae38]
  - @talend/design-system@11.5.3
  - @talend/react-components@17.3.9
  - @talend/react-forms@15.2.4
  - @talend/utils@3.2.5
  - @talend/react-cmf@11.0.2

## 11.3.3

### Patch Changes

- 4f5cc5c: Bump security CVE
- Updated dependencies [4f5cc5c]
  - @talend/react-cmf@11.0.1
  - @talend/react-components@17.3.6
  - @talend/design-system@11.5.2
  - @talend/react-forms@15.2.3
  - @talend/utils@3.2.4

## 11.3.2

### Patch Changes

- Updated dependencies [816bb91]
  - @talend/react-cmf@11.0.0

## 11.3.1

### Patch Changes

- 6d93484: Upgrade cmf

## 11.3.0

### Minor Changes

- ea14b87: Fix Dependabot alerts

### Patch Changes

- Updated dependencies [5168318]
- Updated dependencies [ea14b87]
  - @talend/design-system@11.4.0
  - @talend/react-components@17.3.1
  - @talend/react-cmf@10.1.0

## 11.2.1

### Patch Changes

- c3b6358: docs: update links from surge to github.io
- Updated dependencies [c3b6358]
  - @talend/react-components@17.2.1
  - @talend/react-cmf@10.0.2

## 11.2.0

### Minor Changes

- da838fe: fix(TMC-29799): highlighting selected item in side panel and opening link in new tab

## 11.1.0

### Minor Changes

- be457e9: fix(containers): Expose defaultRegistry through ComponentForm.kit

## 11.0.4

### Patch Changes

- 7ebe036: Revert "fix: Fix exports to allow deep imports"
- Updated dependencies [7ebe036]
  - @talend/design-system@11.0.5
  - @talend/react-components@17.1.2
  - @talend/utils@3.2.3

## 11.0.3

### Patch Changes

- f321a0d: Remove unused tsconfig.esm.json (initially added to use TSC but we stay with babel at the end)
- Updated dependencies [f321a0d]
  - @talend/design-system@11.0.4
  - @talend/react-components@17.1.1
  - @talend/react-forms@15.0.1
  - @talend/utils@3.2.2
  - @talend/react-cmf@10.0.1

## 11.0.2

### Patch Changes

- 94aad7d: fix: Fix exports to allow deep imports
- Updated dependencies [94aad7d]
  - @talend/design-system@11.0.3
  - @talend/react-components@17.0.1
  - @talend/utils@3.2.1

## 11.0.1

### Patch Changes

- c520cd8: fix(containers): Fix tsconfig to have right d.ts files

## 11.0.0

### Major Changes

- c3750a1: chore: upgrade dependencies

  Major upgrade for all packages that have a peerDependency on react or react-dom. Those packages now ask for react@18 and react-dom@18.

### Patch Changes

- Updated dependencies [c3750a1]
  - @talend/design-system@11.0.0
  - @talend/react-components@17.0.0
  - @talend/react-forms@15.0.0
  - @talend/react-cmf@10.0.0
  - @talend/utils@3.2.0

## 10.8.0

### Minor Changes

- 3bd16fc: Add support to ESM

### Patch Changes

- Updated dependencies [ced37a2]
- Updated dependencies [3bd16fc]
  - @talend/react-components@16.2.0
  - @talend/design-system@10.6.0
  - @talend/react-forms@14.1.0
  - @talend/utils@3.1.0
  - @talend/react-cmf@9.1.0

## 10.7.4

### Patch Changes

- Updated dependencies [e48ae5f]
  - @talend/react-cmf@9.0.0

## 10.7.3

### Patch Changes

- Updated dependencies [0629df7]
  - @talend/react-forms@14.0.0

## 10.7.2

### Patch Changes

- Updated dependencies [ce93823]
  - @talend/design-system@10.0.0
  - @talend/react-components@16.0.0
  - @talend/react-forms@13.2.3

## 10.7.1

### Patch Changes

- 1abc22f: chore: upgrade dependencies
- Updated dependencies [1abc22f]
- Updated dependencies [5cedaf1]
  - @talend/design-system@9.8.1
  - @talend/react-components@15.3.1
  - @talend/react-forms@13.2.2
  - @talend/utils@3.0.4
  - @talend/react-cmf@8.4.1

## 10.7.0

### Minor Changes

- 9568363: Use include instead of same-origin in the credentials option of fetch.

### Patch Changes

- Updated dependencies [9568363]
  - @talend/design-system@9.2.0
  - @talend/react-components@15.1.0
  - @talend/react-forms@13.1.0
  - @talend/react-cmf@8.4.0

## 10.6.1

### Patch Changes

- Updated dependencies [18c1d97]
- Updated dependencies [18c1d97]
  - @talend/react-components@15.0.0
  - @talend/react-forms@13.0.0
  - @talend/design-system@9.0.0

## 10.6.0

### Minor Changes

- 7d73eb9: TDOPS-5724 - Remove bootstrap theme styling and dependency from packages

### Patch Changes

- Updated dependencies [19304cd]
  - @talend/design-system@8.11.0

## 10.5.1

### Patch Changes

- Updated dependencies [e095335]
- Updated dependencies [922e3eb]
  - @talend/react-components@14.0.0
  - @talend/utils@3.0.0
  - @talend/react-forms@12.5.1
  - @talend/react-cmf@8.3.3
  - @talend/design-system@8.8.3

## 10.5.0

### Minor Changes

- b2d93a4: feat: add @qlik-light theme

### Patch Changes

- Updated dependencies [b2d93a4]
  - @talend/design-system@8.8.0
  - @talend/react-components@13.1.0
  - @talend/react-forms@12.5.0

## 10.4.0

### Minor Changes

- 7de44f9: Removed dependency on react-bootstrap on SelectObject component

### Patch Changes

- Updated dependencies [7de44f9]
- Updated dependencies [7de44f9]
- Updated dependencies [c9e740d]
  - @talend/react-components@13.0.0
  - @talend/react-forms@12.4.0

## 10.3.1

### Patch Changes

- c468f2f: chore: upgrade dependencies
- 6c2df2b: Upgrade dependencies using talend-scripts upgrade:deps
- Updated dependencies [c468f2f]
- Updated dependencies [6c2df2b]
  - @talend/design-system@8.6.1
  - @talend/react-bootstrap@2.2.1
  - @talend/react-components@12.3.1
  - @talend/react-forms@12.3.1
  - @talend/react-cmf@8.3.1

## 10.3.0

### Minor Changes

- 24bcb177f: Remove usage of lib keyCode

### Patch Changes

- Updated dependencies [24bcb177f]
- Updated dependencies [c508840d1]
- Updated dependencies [bd152f9d4]
- Updated dependencies [a07c9cb0b]
- Updated dependencies [795a12e2d]
- Updated dependencies [795a12e2d]
  - @talend/design-system@8.6.0
  - @talend/react-bootstrap@2.2.0
  - @talend/react-components@12.3.0
  - @talend/react-forms@12.3.0
  - @talend/react-cmf@8.3.0

## 10.2.0

### Minor Changes

- b9cc5b097: Add missing deps and fix some lint issues

### Patch Changes

- Updated dependencies [b9cc5b097]
- Updated dependencies [b9cc5b097]
- Updated dependencies [b9cc5b097]
- Updated dependencies [b9cc5b097]
  - @talend/utils@2.8.0
  - @talend/design-system@8.2.0
  - @talend/react-cmf@8.2.0
  - @talend/react-forms@12.1.0

## 10.1.1

### Patch Changes

- Updated dependencies [8ec56028a]
  - @talend/react-forms@12.0.0

## 10.1.0

### Minor Changes

- 3f9c8a7bb: update babel config to use babel.config.js instead of .babelrc.json
  add missing deps
  add a tsconfig.build.json to exclude test files

### Patch Changes

- Updated dependencies [3f9c8a7bb]
- Updated dependencies [c76a700a4]
- Updated dependencies [3f9c8a7bb]
- Updated dependencies [2177ddfb3]
- Updated dependencies [3f9c8a7bb]
- Updated dependencies [b8406b6e5]
- Updated dependencies [6b9f49e81]
- Updated dependencies [41bd1b586]
- Updated dependencies [77826b091]
- Updated dependencies [3f9c8a7bb]
- Updated dependencies [3f9c8a7bb]
  - @talend/react-cmf@8.1.0
  - @talend/design-system@8.1.0
  - @talend/react-components@12.1.0
  - @talend/react-forms@11.1.0
  - @talend/react-bootstrap@2.1.0

## 10.0.0

### Major Changes

- 96d688489: React: Upgrade to react 18 and @types/react 18
- 4044f6198: ARCH-662 - Bump i18next from v20 to v23 and react-i18next from v11 to v13

### Patch Changes

- Updated dependencies [96d688489]
- Updated dependencies [9a0732ec5]
- Updated dependencies [da4cf2971]
- Updated dependencies [4044f6198]
  - @talend/react-bootstrap@2.0.0
  - @talend/react-components@12.0.0
  - @talend/react-forms@11.0.0
  - @talend/react-cmf@8.0.0

## 9.1.3

### Patch Changes

- Updated dependencies [40e70c055]
- Updated dependencies [bfc02c4fb]
- Updated dependencies [bfc02c4fb]
  - @talend/react-components@11.0.0
  - @talend/react-forms@10.0.0

## 9.1.2

### Patch Changes

- b8c4161d2: test: rewrite all tests using RTL:
  - fix(ActionSplitDropdown): omit cmf Props
  - fix(ActionDropdown): pass required id for a11y
  - fix: remove old React contextTypes api

- Updated dependencies [fcd8daf3c]
- Updated dependencies [3099c427a]
- Updated dependencies [c7f316d7c]
- Updated dependencies [b8c4161d2]
- Updated dependencies [3099c427a]
  - @talend/react-components@10.3.5
  - @talend/react-forms@9.2.2

## 9.1.1

### Patch Changes

- b326091d2: Fix config of i18n in packages/storybook and upgrade versions of locales in others packages
- Updated dependencies [52d4f2df3]
- Updated dependencies [b326091d2]
- Updated dependencies [85b04cc81]
- Updated dependencies [9719af7af]
  - @talend/react-components@10.3.3
  - @talend/react-forms@9.2.1

## 9.1.0

### Minor Changes

- ae37dc329: feat: update peerDependencies to accept react-18

### Patch Changes

- Updated dependencies [0103ec63f]
- Updated dependencies [ae37dc329]
  - @talend/react-forms@9.2.0
  - @talend/react-components@10.3.0
  - @talend/react-cmf@7.3.0

## 9.0.3

### Patch Changes

- cf697de02: chore: clean React imports to only used properties
- Updated dependencies [cf697de02]
- Updated dependencies [321bd07d7]
- Updated dependencies [708589ad4]
  - @talend/react-components@10.2.3
  - @talend/react-forms@9.1.0

## 9.0.2

### Patch Changes

- 616601fda: chore: clean unnecessary react imports after React v17

  removed by running script `npx react-codemod update-react-imports`

  see doc https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html#removing-unused-react-imports

- Updated dependencies [e7d785a6a]
- Updated dependencies [7a097213f]
- Updated dependencies [616601fda]
- Updated dependencies [f47e34dd0]
- Updated dependencies [7a097213f]
  - @talend/react-components@10.2.2
  - @talend/react-forms@9.0.4
  - @talend/react-cmf@7.2.0

## 9.0.1

### Patch Changes

- 8c09dacd8: fix(HeaderBar): TypeError: Assignment to constant variable.
- Updated dependencies [20f8526e9]
  - @talend/react-components@10.1.1

## 9.0.0

### Major Changes

- 4dfe7b010: feat(TDOPS-3849): add Generic action in HeaderBar component

### Patch Changes

- Updated dependencies [4dfe7b010]
  - @talend/react-components@10.0.0
  - @talend/react-forms@9.0.2

## 8.0.2

### Patch Changes

- 99398080f: chore: apply code style
- Updated dependencies [99398080f]
- Updated dependencies [5e4aad637]
  - @talend/react-forms@9.0.0

## 8.0.1

### Patch Changes

- f0a97113e: chore: remove uuid dependencies. use randomUUID from @talend/utils
- Updated dependencies [f0a97113e]
- Updated dependencies [f0a97113e]
- Updated dependencies [f0a97113e]
  - @talend/react-components@9.0.1
  - @talend/utils@2.5.0
  - @talend/react-cmf@7.1.4
  - @talend/react-forms@8.1.8

## 8.0.0

### Major Changes

- 9c44d724f: ## Breaking changes :
  Specific application themes are beeing removed. They were no longer imported by the webpack config, and now we won't be able to import them manually.
  - SidePanel icon is no more handled by the application theme
  - HeaderBar icon is no more handled by the application theme

  ### HeaderBar

  Use either `icon` or `iconUrl` in the header `brand` property

  ```diff
  <HeaderBar
      ...
  	brand={{
  		...props.brand,
  +       icon: 'talend-tmc-positive',
  	}}
      ...
  };
  ```

  ### SidePanel

  Use `backgroundIcon` in the sidepanel properties

  ```diff
  +import assetsApi from '@talend/assets-api';

  <SidePanel
      ...
  +    backgroundIcon={assetsApi.getURL('/src/svg/products/tmc-negative.svg', '@talend/icons')}
      ...
  />
  ```

### Patch Changes

- Updated dependencies [9c44d724f]
- Updated dependencies [14b462534]
- Updated dependencies [1200c70f8]
  - @talend/react-components@9.0.0
  - @talend/react-forms@8.1.7

## 7.3.2

### Patch Changes

- Updated dependencies [ef3977697]
- Updated dependencies [2be2c3f47]
- Updated dependencies [105990b24]
- Updated dependencies [c0ed60ee5]
  - @talend/react-components@8.0.0
  - @talend/react-forms@8.1.6

## 7.3.1

### Patch Changes

- e2e3ec77b: fix: explicit import of sass-data
- Updated dependencies [e2e3ec77b]
- Updated dependencies [c1bb5178f]
  - @talend/react-components@7.11.0
  - @talend/react-forms@8.1.5

## 7.3.0

### Minor Changes

- a99154a7d: generate minified css using dot min in the name of it

### Patch Changes

- Updated dependencies [c02aeb6ae]
- Updated dependencies [a99154a7d]
- Updated dependencies [262e60063]
  - @talend/react-forms@8.1.0
  - @talend/react-components@7.5.0

## 7.2.4

### Patch Changes

- Updated dependencies [8f396f7d5]
- Updated dependencies [a64664410]
- Updated dependencies [f8a5555eb]
- Updated dependencies [6daf0e5dc]
  - @talend/react-components@7.3.0
  - @talend/react-forms@8.0.0
  - @talend/react-cmf@7.1.3

## 7.2.3

### Patch Changes

- 1770e701b: fix: include peerDependencies in UMD manifest
- Updated dependencies [1770e701b]
  - @talend/react-cmf@7.1.1
  - @talend/react-components@7.0.1
  - @talend/react-forms@7.3.2

## 7.2.2

### Patch Changes

- Updated dependencies [9a581a4bc]
- Updated dependencies [c8fbf0130]
- Updated dependencies [1160ec1f6]
  - @talend/react-components@7.0.0
  - @talend/react-forms@7.3.1

## 7.2.1

### Patch Changes

- 136da403b: fix(Containers): add react-dom as peer dep

## 7.2.0

### Minor Changes

- 47b758112: feat(ARCH-482): use React 17 internally and extend react peer dep version

### Patch Changes

- Updated dependencies [6562e397f]
- Updated dependencies [47b758112]
  - @talend/react-components@6.49.0
  - @talend/react-cmf@7.1.0
  - @talend/react-forms@7.3.0

## 7.1.0

### Minor Changes

- 66fa02548: move from react-bootstrap to @talend/react-bootstrap

### Patch Changes

- Updated dependencies [7d1f9f509]
- Updated dependencies [66fa02548]
  - @talend/react-components@6.47.0
  - @talend/react-forms@7.2.0

## 7.0.5

### Patch Changes

- 5062e05c1: fix(ComponentForm): infinite rendering because of new Map ref everytime
- Updated dependencies [aaba017d2]
  - @talend/react-components@6.44.11

## 7.0.4

### Patch Changes

- 22fee906d: chore(ARCH-482/ComponentForm): remove deprecated lifecycle
- Updated dependencies [66a9b86bc]
- Updated dependencies [0f848b415]
  - @talend/react-components@6.44.8

## 7.0.3

### Patch Changes

- d839ab8ed: fix: MultiSelect in text mode
- Updated dependencies [d839ab8ed]
  - @talend/react-forms@7.0.4

## 7.0.2

### Patch Changes

- 275c25ee0: chore(dependencies): auto update for maintenance purpose

  ```diff
  -    "@talend/react-components": "^6.43.5"
  +    "@talend/react-components": "^6.44.0"
  ```

- Updated dependencies [275c25ee0]
- Updated dependencies [275c25ee0]
  - @talend/react-components@6.44.1
  - @talend/react-forms@7.0.2

## 7.0.1

### Patch Changes

- 618951c8b: chore(deps): auto update for maintenance purpose
- Updated dependencies [618951c8b]
- Updated dependencies [f5e3a7ead]
  - @talend/react-cmf@7.0.1
  - @talend/react-components@6.43.5
  - @talend/react-forms@7.0.1

## 7.0.0

### Major Changes

- 593026b37: Redux major upgrade with saga

### Patch Changes

- Updated dependencies [593026b37]
  - @talend/react-cmf@7.0.0
  - @talend/react-forms@7.0.0

## 6.39.3

### Patch Changes

- 86f208189: chore: upgrade dependencies and align @talend scoped packages to latest
- Updated dependencies [86f208189]
  - @talend/react-cmf@6.39.1
  - @talend/react-components@6.43.3
  - @talend/react-forms@6.43.2

## 6.39.2

### Patch Changes

- 9b3fe8520: Redirect: move the dispatch into a useLayoutEffect

## 6.39.1

### Patch Changes

- 039b85775: chore: upgrade dependencies and align @talend scoped packages to latest
- Updated dependencies [039b85775]
  - @talend/react-cmf@6.38.5
  - @talend/react-components@6.41.3
  - @talend/react-forms@6.43.1

## 6.39.0

### Minor Changes

- 41f8343e2: feat: add support for initial state

### Patch Changes

- Updated dependencies [d5f261f49]
  - @talend/react-components@6.41.1
  - @talend/react-forms@6.41.3

## 6.38.0

### Minor Changes

- b55f6de12: feat(router-bridge/SidePanel): support route basename

### Patch Changes

- 667cd0a50: chore: upgrade dependencies and align @talend scoped packages to latest
- Updated dependencies [667cd0a50]
- Updated dependencies [2d9e62a2a]
- Updated dependencies [7dde61e46]
  - @talend/react-cmf@6.38.4
  - @talend/react-components@6.40.0
  - @talend/react-forms@6.41.0

## 6.37.3

### Patch Changes

- f1f4ec5bc: fix(workspace-run): package run order
- Updated dependencies [f1f4ec5bc]
  - @talend/react-cmf@6.38.3
  - @talend/react-components@6.39.2
  - @talend/react-forms@6.39.2

## 6.37.2

### Patch Changes

- 3e9121287: chore(build): order packages on pre-release hook
- Updated dependencies [3e9121287]
- Updated dependencies [80ca14323]
  - @talend/react-cmf@6.38.2
  - @talend/react-components@6.39.1
  - @talend/react-forms@6.39.1

## 6.37.1

### Patch Changes

- 0bd4c26f8: Fix pre-release script: remove display=none option
- Updated dependencies [0bd4c26f8]
  - @talend/react-cmf@6.38.1
  - @talend/react-components@6.38.1
  - @talend/react-forms@6.38.1

## 6.37.0

### Minor Changes

- 477f2e3fc: ComponentForm: Call onChange/onSubmit props (#3389)
