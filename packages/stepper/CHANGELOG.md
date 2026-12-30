# @talend/react-stepper

## 17.0.0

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

- c10de1f: chore(deps): update react-redux from 7.x to 9.3
- 3132691: Upgrade `react-virtualized` to 10.0.2 and migrate virtualized lists, tables, trees, enumeration, and lazy-loading components to the v10 API.

  Breaking migration: `react-virtualized` 10 removes `AutoSizer`, the `scrollToIndex`/`scrollToAlignment` controlled props, deep-package imports, the separate DefinitelyTyped dependency, and the legacy UMD export. `AutoSizer` now comes from `react-virtualized-auto-sizer` and uses `renderProp` instead of function children; its dimensions can be `undefined` until measured. Guard virtualized list rendering until required dimensions are available, or use an explicit default height where appropriate. Replace controlled scroll props with ref methods such as `listRef.current?.scrollToRow({ index, align })`. Update mocks and do not rely on removed UMD or DefinitelyTyped surfaces.

### Patch Changes

- f481a76: chore(deps): upgrade react-transition-group from 2.9.0 to 4.4.5

  `@talend/react-stepper` does not use `react-transition-group` directly, so it is no longer a peer dependency.
  If you pass a custom `animation` / `transition` component to `@talend/react-bootstrap`, use `react-transition-group` v4.

- Updated dependencies [1761c56]
- Updated dependencies [d9bfad2]
- Updated dependencies [a36c954]
- Updated dependencies [abbf0fb]
- Updated dependencies [f481a76]
- Updated dependencies [3132691]
  - @talend/react-components@22.0.0
  - @talend/design-system@15.0.0

## 16.0.0

### Major Changes

- 9eac725: chore: bump react-router to v7 from transitive dependencies

### Patch Changes

- Updated dependencies [b9468a0]
- Updated dependencies [b9468a0]
- Updated dependencies [b9468a0]
  - @talend/design-system@14.0.0
  - @talend/react-components@21.0.0

## 15.0.0

### Major Changes

- 1065a4a: Bump major: depends on @talend/react-components which upgrades Immutable.js to v5 (breaking change).

  See the [migration guide](../docs/breaking-change-immutable-v5.md) for full details and upgrade instructions.

### Patch Changes

- Updated dependencies [1065a4a]
  - @talend/react-components@20.0.0

## 14.0.0

### Major Changes

- 7fe814a: feat: upgrade i18next to ^26.4.2 and react-i18next to ^17.0.15

  Peer dependencies are updated accordingly: consumers must now provide `i18next` `^26.4.2` and `react-i18next` `^17.0.15`.

### Patch Changes

- Updated dependencies [7fe814a]
  - @talend/design-system@13.0.0
  - @talend/react-components@19.0.0

## 13.1.4

### Patch Changes

- 38153a0: chore: Use `oxlint` instead of `eslint`
- Updated dependencies [38153a0]
  - @talend/react-components@18.1.5
  - @talend/design-system@12.1.5
  - @talend/design-tokens@4.1.5

## 13.1.3

### Patch Changes

- 685d45a: fix: cwe-407 update immutable
- Updated dependencies [e52b3e1]
- Updated dependencies [685d45a]
- Updated dependencies [ce6a03c]
- Updated dependencies [00ac57c]
- Updated dependencies [9b87959]
  - @talend/design-system@12.1.4
  - @talend/design-tokens@4.1.4
  - @talend/react-components@18.1.4

## 13.1.2

### Patch Changes

- 1b28ef5: chore: move devDeps at the repository level, review build, test lint.\
- Updated dependencies [1b28ef5]
  - @talend/design-system@12.1.3
  - @talend/design-tokens@4.1.3
  - @talend/react-components@18.1.3

## 13.1.2

### Patch Changes

- 4408b98: chore: upgrade dependencies
- Updated dependencies [4408b98]
- Updated dependencies [0a659cc]
  - @talend/react-components@18.1.2
  - @talend/design-system@12.1.2
  - @talend/design-tokens@4.1.2

## 13.1.1

### Patch Changes

- 6181519: chore: update eslint 10
- Updated dependencies [6181519]
  - @talend/design-system@12.1.1
  - @talend/design-tokens@4.1.1
  - @talend/react-components@18.1.1

## 13.1.0

### Minor Changes

- c1eae85: Update eslint to v9 + update config

### Patch Changes

- Updated dependencies [c1eae85]
- Updated dependencies [b8c0bc6]
  - @talend/design-system@12.1.0
  - @talend/design-tokens@4.1.0
  - @talend/react-components@18.1.0

## 13.0.0

### Major Changes

- 18e73d1: chore: move from sass to css
- 16703c7: chore: drop UMD format

### Minor Changes

- bb95e38: Fix CVE's by upgrading sq to v6.14.1, tar to 7.5.4 and eslint to 9.39.2

### Patch Changes

- Updated dependencies [ecbfee8]
- Updated dependencies [ecbfee8]
- Updated dependencies [bb95e38]
- Updated dependencies [a525026]
- Updated dependencies [1d3bb12]
- Updated dependencies [18e73d1]
- Updated dependencies [ecbfee8]
- Updated dependencies [53e97a0]
- Updated dependencies [16703c7]
  - @talend/react-components@18.0.0
  - @talend/design-system@12.0.0
  - @talend/design-tokens@4.0.0

## 12.3.0

### Minor Changes

- ed37213: Update dependencies

### Patch Changes

- Updated dependencies [ed37213]
  - @talend/design-system@11.9.0
  - @talend/design-tokens@3.5.0
  - @talend/react-components@17.6.0

## 12.2.0

### Minor Changes

- 3a513cb: Update deps

### Patch Changes

- Updated dependencies [3a513cb]
  - @talend/design-system@11.8.0
  - @talend/react-components@17.5.0

## 12.1.0

### Minor Changes

- 00e4dde: Bump deps and set RHF to latest with caret

### Patch Changes

- Updated dependencies [00e4dde]
  - @talend/design-system@11.7.0
  - @talend/react-components@17.4.0

## 12.0.3

### Patch Changes

- de6ae38: Bump dependencies
- Updated dependencies [de6ae38]
  - @talend/design-system@11.5.3
  - @talend/design-tokens@3.4.5
  - @talend/react-components@17.3.9

## 12.0.2

### Patch Changes

- ae979f0: Bump dependencies
- Updated dependencies [ae979f0]
  - @talend/react-components@17.3.8

## 12.0.1

### Patch Changes

- 4f5cc5c: Bump security CVE
- Updated dependencies [4f5cc5c]
  - @talend/react-components@17.3.6
  - @talend/design-system@11.5.2
  - @talend/design-tokens@3.4.4

## 12.0.0

### Major Changes

- c3750a1: chore: upgrade dependencies

  Major upgrade for all packages that have a peerDependency on react or react-dom. Those packages now ask for react@18 and react-dom@18.

### Patch Changes

- Updated dependencies [c3750a1]
  - @talend/design-system@11.0.0
  - @talend/react-components@17.0.0
  - @talend/design-tokens@3.4.0

## 11.1.3

### Patch Changes

- a10f800: Fix: remove tilde for @use in sass files
- f546896: Fix: improve call of use in sass files + fix ts lint
- Updated dependencies [a10f800]
- Updated dependencies [4713998]
- Updated dependencies [25fb283]
- Updated dependencies [ceb4faf]
- Updated dependencies [f546896]
  - @talend/design-system@10.4.2
  - @talend/react-components@16.1.1

## 11.1.2

### Patch Changes

- Updated dependencies [ce93823]
  - @talend/design-system@10.0.0
  - @talend/react-components@16.0.0

## 11.1.1

### Patch Changes

- 1abc22f: chore: upgrade dependencies
- Updated dependencies [1abc22f]
- Updated dependencies [5cedaf1]
  - @talend/design-system@9.8.1
  - @talend/design-tokens@3.1.1
  - @talend/react-components@15.3.1

## 11.1.0

### Minor Changes

- 9568363: Use include instead of same-origin in the credentials option of fetch.

### Patch Changes

- Updated dependencies [9568363]
  - @talend/design-system@9.2.0
  - @talend/design-tokens@3.1.0
  - @talend/react-components@15.1.0

## 11.0.1

### Patch Changes

- Updated dependencies [b1c72a1]
  - @talend/design-tokens@3.0.0
  - @talend/react-components@15.0.1
  - @talend/design-system@9.0.1

## 11.0.0

### Major Changes

- 18c1d97: `rem` values have been updated to correspond to the new `rem` base (16px) define by the design system

### Patch Changes

- Updated dependencies [18c1d97]
- Updated dependencies [18c1d97]
  - @talend/react-components@15.0.0
  - @talend/design-system@9.0.0

## 10.2.1

### Patch Changes

- Updated dependencies [e095335]
- Updated dependencies [922e3eb]
  - @talend/react-components@14.0.0
  - @talend/design-system@8.8.3

## 10.2.0

### Minor Changes

- b2d93a4: feat: add @qlik-light theme

### Patch Changes

- Updated dependencies [b2d93a4]
  - @talend/design-system@8.8.0
  - @talend/design-tokens@2.11.0
  - @talend/react-components@13.1.0

## 10.1.2

### Patch Changes

- Updated dependencies [7de44f9]
  - @talend/react-components@13.0.0

## 10.1.1

### Patch Changes

- c468f2f: chore: upgrade dependencies
- Updated dependencies [c468f2f]
- Updated dependencies [6c2df2b]
  - @talend/design-system@8.6.1
  - @talend/design-tokens@2.10.1
  - @talend/react-components@12.3.1

## 10.1.0

### Minor Changes

- b9cc5b097: Add missing deps

### Patch Changes

- Updated dependencies [b9cc5b097]
- Updated dependencies [b9cc5b097]
  - @talend/design-tokens@2.10.0
  - @talend/design-system@8.2.0

## 10.0.0

### Major Changes

- 8ec56028a: deps: bump react-hook-form to 7.X

  So if you are using rhf in your project you should also bump it and apply the migration guide
  https://legacy.react-hook-form.com/migrate-v6-to-v7/

## 9.1.0

### Minor Changes

- 3f9c8a7bb: update babel config to use babel.config.js instead of .babelrc.json
  add missing deps
  add tsconfig.build.json to exclude test
  fix prettier config

### Patch Changes

- Updated dependencies [c76a700a4]
- Updated dependencies [3f9c8a7bb]
- Updated dependencies [2177ddfb3]
- Updated dependencies [b8406b6e5]
- Updated dependencies [6b9f49e81]
- Updated dependencies [41bd1b586]
- Updated dependencies [3f9c8a7bb]
  - @talend/design-system@8.1.0
  - @talend/react-components@12.1.0

## 9.0.0

### Major Changes

- 96d688489: React: Upgrade to react 18 and @types/react 18
- 4044f6198: ARCH-662 - Bump i18next from v20 to v23 and react-i18next from v11 to v13

### Patch Changes

- Updated dependencies [96d688489]
- Updated dependencies [9a0732ec5]
- Updated dependencies [9a0732ec5]
- Updated dependencies [da4cf2971]
- Updated dependencies [bacaa4b31]
- Updated dependencies [4044f6198]
- Updated dependencies [9a0732ec5]
  - @talend/design-system@8.0.0
  - @talend/react-components@12.0.0

## 8.1.0

### Minor Changes

- a6da3c974: feat(TDC-7256/StepperForm) - Added new StepperForm component to centralize all the logic related to a Stepper flow

### Patch Changes

- Updated dependencies [fbce059c2]
- Updated dependencies [72b95c880]
  - @talend/design-system@7.14.2
  - @talend/react-components@11.2.3

## 8.0.0

### Major Changes

- bfc02c4fb: feat: upgrade major dependency @talend/react-components

### Patch Changes

- Updated dependencies [40e70c055]
- Updated dependencies [bfc02c4fb]
  - @talend/react-components@11.0.0

## 7.2.0

### Minor Changes

- ae37dc329: feat: update peerDependencies to accept react-18

### Patch Changes

- Updated dependencies [ae37dc329]
  - @talend/react-components@10.3.0

## 7.1.5

### Patch Changes

- Updated dependencies [4dfe7b010]
  - @talend/react-components@10.0.0

## 7.1.4

### Patch Changes

- Updated dependencies [9c44d724f]
- Updated dependencies [14b462534]
- Updated dependencies [1200c70f8]
  - @talend/react-components@9.0.0

## 7.1.3

### Patch Changes

- Updated dependencies [ef3977697]
- Updated dependencies [2be2c3f47]
- Updated dependencies [105990b24]
- Updated dependencies [c0ed60ee5]
  - @talend/react-components@8.0.0

## 7.1.2

### Patch Changes

- 1770e701b: fix: include peerDependencies in UMD manifest
- Updated dependencies [1770e701b]
  - @talend/react-components@7.0.1

## 7.1.1

### Patch Changes

- Updated dependencies [9a581a4bc]
- Updated dependencies [c8fbf0130]
- Updated dependencies [1160ec1f6]
  - @talend/react-components@7.0.0

## 7.1.0

### Minor Changes

- 47b758112: feat(ARCH-482): use React 17 internally and extend react peer dep version

### Patch Changes

- Updated dependencies [6562e397f]
- Updated dependencies [47b758112]
  - @talend/react-components@6.49.0

## 7.0.2

### Patch Changes

- 275c25ee0: chore(dependencies): auto update for maintenance purpose

  ```diff
  -    "@talend/react-components": "^6.43.5"
  +    "@talend/react-components": "^6.44.0"
  ```

- Updated dependencies [275c25ee0]
  - @talend/react-components@6.44.1

## 7.0.1

### Patch Changes

- 618951c8b: chore(deps): auto update for maintenance purpose
- Updated dependencies [618951c8b]
  - @talend/react-components@6.43.5

## 7.0.0

### Major Changes

- 593026b37: Redux major upgrade with saga

## 6.36.6

### Patch Changes

- 86f208189: chore: upgrade dependencies and align @talend scoped packages to latest
- Updated dependencies [86f208189]
  - @talend/react-components@6.43.3

## 6.36.5

### Patch Changes

- 039b85775: chore: upgrade dependencies and align @talend scoped packages to latest
- Updated dependencies [039b85775]
  - @talend/react-components@6.41.3

## 6.36.4

### Patch Changes

- 667cd0a50: chore: upgrade dependencies and align @talend scoped packages to latest
- Updated dependencies [667cd0a50]
- Updated dependencies [7dde61e46]
  - @talend/react-components@6.40.0

## 6.36.3

### Patch Changes

- f1f4ec5bc: fix(workspace-run): package run order
- Updated dependencies [f1f4ec5bc]
  - @talend/react-components@6.39.2

## 6.36.2

### Patch Changes

- 3e9121287: chore(build): order packages on pre-release hook
- Updated dependencies [3e9121287]
- Updated dependencies [80ca14323]
  - @talend/react-components@6.39.1

## 6.36.1

### Patch Changes

- 0bd4c26f8: Fix pre-release script: remove display=none option
- Updated dependencies [0bd4c26f8]
  - @talend/react-components@6.38.1
