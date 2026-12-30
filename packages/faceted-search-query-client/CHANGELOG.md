# @talend/react-faceted-search-query-client

## 6.0.0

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

- Updated dependencies [abbf0fb]
- Updated dependencies [3132691]
  - @talend/react-faceted-search@26.0.0

## 5.0.0

### Major Changes

- 1ad75cc: chore: react-router v7 transitive update

### Patch Changes

- Updated dependencies [9eac725]
  - @talend/react-faceted-search@25.0.0

## 4.0.0

### Major Changes

- 1065a4a: Bump major: depends on @talend/react-faceted-search (peer dependency) which upgrades Immutable.js to v5 (breaking change).

  See the [migration guide](../docs/breaking-change-immutable-v5.md) for full details and upgrade instructions.

### Patch Changes

- Updated dependencies [1065a4a]
  - @talend/react-faceted-search@24.0.0

## 3.1.5

### Patch Changes

- Updated dependencies [7fe814a]
  - @talend/react-faceted-search@23.0.0

## 3.1.4

### Patch Changes

- 38153a0: chore: Use `oxlint` instead of `eslint`

## 3.1.3

### Patch Changes

- 1b28ef5: chore: move devDeps at the repository level, review build, test lint.\
- Updated dependencies [1b28ef5]
  - @talend/react-faceted-search@22.1.3

## 3.1.2

### Patch Changes

- 4408b98: chore: upgrade dependencies

## 3.1.1

### Patch Changes

- 6181519: chore: update eslint 10

## 3.1.0

### Minor Changes

- c1eae85: Update eslint to v9 + update config

## 3.0.0

### Major Changes

- 18e73d1: chore: move from sass to css
- 16703c7: chore: drop UMD format

### Minor Changes

- bb95e38: Fix CVE's by upgrading sq to v6.14.1, tar to 7.5.4 and eslint to 9.39.2

### Patch Changes

- Updated dependencies [ecbfee8]
- Updated dependencies [bb95e38]
- Updated dependencies [a525026]
- Updated dependencies [1d3bb12]
- Updated dependencies [18e73d1]
- Updated dependencies [16703c7]
  - @talend/react-faceted-search@22.0.0

## 2.1.0

### Minor Changes

- ed37213: Update dependencies

## 2.0.2

### Patch Changes

- de6ae38: Bump dependencies

## 2.0.1

### Patch Changes

- 4f5cc5c: Bump security CVE

## 2.0.0

### Patch Changes

- Updated dependencies [78b4dbf]
  - @talend/react-faceted-search@21.0.0
