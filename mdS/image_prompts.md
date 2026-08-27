# Move Into Order — Living Image Prompt & Asset Register

## Current asset policy

The website will use purpose-built **warm-paper placeholders** until you attach the image files in this chat. Every placeholder identifies its intended composition, so a supplied image can be inserted without redesigning the layout. The attempted visual generation could not run because the daily image quota is exhausted; these prompts are therefore the source of truth for a creator or later generation pass.

| ID | Placement | Required ratio | Status | File naming request |
| --- | --- | --- | --- | --- |
| `MIO-01` | Hero right-side visual | 16:9 landscape | Placeholder active | `mio-hero-box.png` |
| `MIO-02` | Room-map story visual | 4:3 landscape | Placeholder active | `mio-room-map.png` |
| `MIO-03` | Final CTA visual | 16:9 landscape | Placeholder active | `mio-complete-home.png` |
| `MIO-04` | Header mark and favicon | 1:1 transparent PNG | Placeholder active | `mio-logo-mark.png` |

## Palette anchor

Use warm ivory `#F6F0E4`, charcoal `#24211D`, Move Orange `#FF5A36`, blueprint blue `#3A79A8`, muted green `#5E7B63`, and natural corrugated cardboard. Keep every image text-free; all copy will be rendered accessibly in the website.

## MIO-01 — Hero box

> **Create a premium editorial 3D illustration for a moving-planning website hero.** Subject: one oversized corrugated cardboard moving box, three-quarter perspective, lid flaps slightly open, releasing just four clean sculptural objects: a cobalt-blue ceramic mug, a saturated orange desk lamp, a leafy green plant in a clay pot, and a small charcoal-blue book. Composition: landscape wide 16:9, the box positioned on the right half, generous uninterrupted warm ivory paper-texture negative space on the left for HTML headline text, a large pale blueprint-blue circular spotlight behind the box, small architectural line accents and very subtle cast shadows. Style: refined art direction, tactile cardboard fibers, soft studio lighting, editorial design magazine, minimal rather than photorealistic, crisp geometry, warm cream, charcoal, action orange, and blueprint blue. Text/content: no text, no letters, no logos. Avoid: people, extra objects, clutter, dashboards, gradients, reflections, border frames, watermark.

## MIO-02 — Room map

> **Create an editorial illustration for the room-planning section of a premium moving-planning website.** Subject: a clean top-down apartment floor plan made from hand-drawn thin charcoal architectural lines on warm ivory paper, with one compact kitchen, bedroom, study, and living space. Each room contains exactly one simplified color-block moving box and one small object indicator: orange lamp for living room, blue mug for kitchen, green plant for bedroom, blue book for study. Composition: 4:3 landscape, full bleed but keep clean paper margins all around; abundant calm negative space in the upper-right corner for overlay HTML text. Style: a sophisticated hybrid of architectural blueprint and modern editorial illustration; warm paper grain, blueprint-blue secondary lines, orange pin accents, subtle shadows, exact clean vector-like linework. Text/content: no text, no letters, no labels. Avoid: people, photorealism, illegible markings, overly dense linework, glossy UI panels, watermark.

## MIO-03 — Complete home

> **Create a final call-to-action visual for a premium moving-planning website.** Subject: an inviting, stylized apartment interior seen in cutaway/isometric view after moving day is organized—warm neutral sofa, orange reading lamp, blue shelving, green houseplant, neatly placed moving box being used as a storage bench, simple framed artwork. Composition: horizontal 16:9, the furnished home grouped on the left and center, with intentional soft warm paper-texture empty space on the right for HTML CTA copy. Style: editorial illustration with tactile matte-paper materials and restrained isometric depth, inspired by high-end design publications; dark charcoal line details, action orange and blueprint blue accents, soft daylight. Text/content: no text, no branding, no labels. Avoid: people, clutter, photorealistic rendering, glossy surfaces, UI screenshot, watermark.

## MIO-04 — Brand mark

> **Create a bold, minimal brand icon for a premium moving-planning product, but render no words.** Subject: a geometric cardboard-box icon whose open flaps subtly form the outline of a tidy house and an upward-moving arrow. Composition: centered, simple unmistakable silhouette, generous padding. Style: flat graphic mark, electric orange main shape with a small blueprint-blue interior cutout, charcoal accent line only if necessary; designed to be legible in a website header and as a favicon. Text/content: no text, no letters, no monogram. Constraints: true transparent background with clean alpha edges, no drop shadow, no border, no watermark. Avoid: gradients, 3D rendering, tiny detail, generic moving-truck symbols.

## Attachment handoff

Attach each file in this chat using its requested file name, or say which ID it replaces. I will upload it to the project’s managed asset storage, update the exact visual placement, and retain the fallback placeholder until the final asset passes the basic composition check.

## Completeness check

The current build requires **exactly four external images**: the hero art, the room-map illustration, the completed-home CTA art, and the transparent logo mark. All other visual components—the animated hero geometry, floor-plan line work, room object cards, route lines, moving labels, and interface feedback—are deliberately built in React, Three.js, SVG, and CSS. No stock photos or duplicate decorative images are needed.

| If you attach | Recommended delivery | Integration outcome |
| --- | --- | --- |
| `MIO-01` | PNG or WebP, at least 2400 × 1350 px | It replaces the hero’s `MIO-01` placeholder surface while the interactive 3D box stays available as an intentional foreground interaction. |
| `MIO-02` | PNG or WebP, at least 1800 × 1350 px | It replaces the floor-plan placeholder and retains the page’s HTML section copy for readability. |
| `MIO-03` | PNG or WebP, at least 2400 × 1350 px | It replaces the final image slot and preserves the text-safe right-hand area defined in the prompt. |
| `MIO-04` | Transparent PNG or SVG, at least 1024 × 1024 px | It replaces the CSS mark in the header and will be configured as the visible favicon. |

The requested image-generation prompts are complete and will remain the maintained source of truth as further assets are added.
