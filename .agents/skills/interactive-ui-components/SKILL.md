---
name: interactive-ui-components
description: "Build, repair or review behavior of interactive web controls such as tabs, drawers, dialogs, pickers, carousels and forms. เมนูเลื่อน แท็บ ปุ่มกด ฟอร์ม ป๊อปอัป เลือกสินค้า ใช้คีย์บอร์ดหรือจอสัมผัส. Focus on control states and input, not page composition."
---

# Interactive UI Components

Identify the existing component, callers, state owner, emitted action and how the user cancels or recovers. Preserve its public API and reuse project primitives. Use semantic HTML first. A link goes somewhere, a button performs an action and a form submits. Scope changes to the requested control.

## Match behavior to the control

- **Navigation and tabs.** Use links and `aria-current="page"` for routes. Use tabs for switching panels in place. Keep one tab in the tab order and support arrow navigation. For slow panels let Enter or Space activate. Tie the spotlight or expanding label to the real selection. A collapsed icon still needs a name.
- **Drawer or dialog.** For a modal, label the surface, move focus inside, keep background content inert, handle Escape and provide a visible close action. Restore focus to the opener or a meaningful successor. Release scroll locks on every exit, including a resize to desktop. A persistent sidebar leaves page content reachable.
- **Product rail or picker.** Keep one selected ID across image, label, price and action. Use native radio buttons for exclusive options when suitable. Provide tap, keyboard and visible alternatives to drag or hover. Avoid layout shifts when an option expands.
- **Timed cards or carousel.** Give manual controls priority, allow pausing automatic changes, stop cycling on focus and avoid announcing autoplay continuously. Keep hidden slides out of the tab sequence.
- **Form or async button.** Display validation by the relevant field, associate the explanation, preserve entered values on failure and offer a retry. Guard duplicate submits and ignore stale responses. Do not make a cancel or decline action evade the pointer.

For “แตะเลือกชุดแล้วดูรายละเอียดได้” keep the chosen item selected after the pointer leaves. Let a tap change selection without committing a purchase.

## Check the transitions

Trace idle, focus, active, pending, success and failure as applicable. Verify a complete keyboard-only path and a touch path, focus visibility, accessible names, Thai text wrapping, repeat input and escape or retry. Test the actual resulting state and event count. In review-only work describe the failing sequence and its impact.
