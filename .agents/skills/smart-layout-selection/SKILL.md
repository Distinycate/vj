---
name: smart-layout-selection
description: "Choose or revise responsive page structure, visual hierarchy and breakpoints for a new screen, landing page, login, catalog or crowded layout. จัดหน้าเว็บ วางเลย์เอาต์ แก้หน้าล้นมือถือ จัดลำดับเนื้อหา. A single control or copy edit rarely needs a new layout."
---

# Smart Layout Selection

Start with the primary action, the content people must compare, and the smallest screen in scope. Inspect the current page, shared shell, spacing scale, navigation and real content lengths. Preserve the requested style and working routes. For a layout repair, identify the first overflowing or hidden region and fix it locally.

## Choose the structure by content

| Need | Pattern | Narrow layout |
| --- | --- | --- |
| Explain one offer and start | Hero with one dominant action and a matching visual | Put the action before a tall decorative image |
| Keep frequent actions available during long scrolls | Sticky header with reserved space | Condense it, ensure anchors and focused controls stay visible |
| Pair a visual with a short form | Split screen | Prioritize the form and collapse secondary art |
| Navigate many work areas | Sidebar with a flexible content column | Keep the current section visible, move navigation to a drawer |
| Read a document with an outline and references | Holy grail with header, left outline, main, right context and footer | Follow reading order, fold optional rails |
| Compare equivalent lessons or products | Card grid with aligned key facts | Fit columns to readable card width, then stack |
| Show a primary task plus supporting facts | Bento grid sized by importance | Lead with the task, keep the remaining order meaningful |
| Browse uneven creative work | Masonry for independent items | Preserve logical reading and tab order, avoid for ordered tasks |
| Feature a wide visual in long text | Full-bleed media inside a readable text flow | Reserve aspect ratio and preserve the focal point |
| Reveal occasional navigation or filters | Drawer with a visible trigger | Make dismissal and selected context clear |

Combine patterns only when they solve different problems. For “จัดหน้าเลือกบทเรียนให้หาเรื่องที่เรียนค้างได้ง่าย” give the current lesson a resume action, then show comparable lessons in a grid. For a list requiring precise column comparison, prefer a table.

## Implement and check

Use content-driven breakpoints. In CSS Grid, allow the main column to shrink with `minmax(0, 1fr)`. For equal cards, adapt `repeat(auto-fit, minmax(min(100%, 17rem), 1fr))` to actual labels. Keep reading order in the DOM. Avoid hiding body overflow to mask width errors.

When implementing, inspect a narrow phone, an intermediate width and a desktop including just around each layout change. Exercise long Thai labels, enlarged text, empty lists and a crowded state. Check horizontal overflow, sticky collisions, keyboard order and reachability of the primary action. For recommendations only, describe what moves and why.
