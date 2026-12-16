---
name: premium-web-motion
description: "Design or implement purposeful web motion, scroll storytelling, animated reveals, 3D flips, particles, transitions and reduced-motion alternatives. แอนิเมชันเว็บ เอฟเฟกต์เปิดกล่อง เลื่อนแล้วเปลี่ยนภาพ พลิกการ์ด ลดการเคลื่อนไหว. Use for motion design, not routine static styling."
---

# Premium Web Motion

Define the trigger, starting state, moving subject, final state and interruption behavior. Match the existing visual language and motion tokens. Choose a single focal effect per transition. On a utilitarian screen keep feedback quick enough for repeated input.

## Pick an effect with a purpose

- **Compare variants.** Keep the frame anchored. Crossfade the product, tint and caption from one selected ID. Preload the next visual when practical. On rapid selection discard late image loads. For “เลือกสีแล้วให้เห็นสีบนเล็บ” update the sample, hand and selected label together, including a text label for the shade.
- **Reveal detail.** Use a 3D flip for a two-sided card, a color sweep for a major scene change, or a grain, brush or liquid mask for editorial imagery. Make the same content accessible by tap and keyboard. Keep the inactive face out of focus order.
- **Tell a story.** Stage text, object and context in reading order. Tie a flythrough or tunnel to explicit progress, preserve normal page scrolling and restore a sensible frame on resize or back navigation. Keep important text legible without the effect.
- **Celebrate a confirmed outcome.** For unboxing, separate anticipation, opening and the readable result. Cap particle counts and stop loops offscreen. Provide skip or replay when appropriate. Replaying a visual must never repeat the underlying transaction.

## Build and verify

Use existing animation tools. CSS transitions usually cover control feedback. Use a timeline for coordinated stages, and a frame loop only for continuous motion. Prefer opacity and transforms, reserve geometry, scope layers and clean up timers, observers and animation frames on removal. For inertia, use elapsed time and stop at rest.

Keep final content available on load failure. Respect `prefers-reduced-motion` in CSS and JS, replacing travel, parallax, flashing or rotation with an immediate change or gentle fade. Cancel ongoing effects when preferences change. Never block navigation or essential state updates on animation completion.

For implementation, inspect the sequence at normal speed, on touch, with rapid repeated input, during navigation and with reduced motion. Check the latest intent wins, the final state remains readable and the page stays responsive. Use a short recording when timing is the evidence needed.
