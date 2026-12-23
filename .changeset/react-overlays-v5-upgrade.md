---
'@talend/react-bootstrap': major
'@talend/react-components': major
'@talend/react-containers': major
'@talend/react-dataviz': major
'@talend/react-faceted-search': major
'@talend/react-faceted-search-query-client': major
'@talend/react-forms': major
'@talend/react-stepper': major
---

chore(react-bootstrap): upgrade react-overlays from 0.9.3 to 5.2.1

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
