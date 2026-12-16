---
name: game-ui-experience
description: "Design player-facing game UI, gamified learning, HUDs, level selection, card collections, quests, rewards, in-game shops and rankings. หน้าเกมนักเรียน เลือกด่าน ภารกิจ สะสมการ์ด เปิดกล่องรางวัล ร้านค้าในเกม กระดานอันดับ. Use for the player experience, not staff reporting or general e-commerce."
---

# Game UI Experience

Identify the player, current objective, next valid action and feedback that proves progress. Read the existing rules for eligibility, ownership, costs, scoring and reset time. Preserve the game economy and use original or authorized art. Keep implementation within the requested scope.

## Match the surface to the player decision

- **Home or level map.** Lead with resume or the next achievable mission. Distinguish available, locked, active and complete with text or icons as well as color. Explain how to unlock the next step.
- **In play.** Keep the HUD outside the play area and touch targets clear of device insets. Highlight only resources, time or objectives used in the current decision. Fit long Thai names, numerals and tall vowel marks.
- **Collection and shop.** Show owned, equipped, duplicate, affordable and unavailable states where relevant. Preview effects and cost before commitment. Keep preview, equip and purchase separate. Avoid adding currencies, odds, scarcity or paid random rewards without a product requirement.
- **Learning and rankings.** Give actionable feedback and a retry after mistakes. Keep mastery separate from points earned through attendance or cosmetics. Prefer personal progress and team goals for children. Respect visibility settings and keep private student results out of public ranks.

## Reward example

For “ทำกล่องรางวัลเมื่อเรียนจบบท” trace eligibility → ready → claiming → confirmed item → collected. Bind the reveal to the confirmed result. Use the existing authoritative state and claim identifier if available. Disable repeated input while pending. After an uncertain response reconcile inventory or claim status before retrying. Reopening or replaying the visual must not grant a second item. Keep the result readable with motion skipped or sound muted.

For a mockup, label simulated results and avoid claiming transaction guarantees. For implementation, use fixtures or test accounts to check locked, eligible, already claimed, rapid double tap, interrupted request, refresh and return. Confirm balance and inventory change once for one valid claim. Mention any unverified server behavior.
