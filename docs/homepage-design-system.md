# Pixelware design system

**A portfolio about how software works.** Start with Okan’s introduction, show one problem he worked on, then let readers explore three projects, his background and his writing.

## Type and color

Use DM Sans for titles, navigation and actions, and Source Serif 4 for the second half of the introduction and short personal passages. Both are served locally. The perspective grid and illustrated project covers draw on [Anthropic’s homepage](https://www.anthropic.com/). Keep the copper octopus in the header and use plain text for section headings.

| Role | Color |
| --- | --- |
| Paper | #FAF9F5 |
| Feature panel | #F0EEE6 |
| Ink and buttons | #141413 |
| Body text | #3D3D3A |
| Secondary text | #5E5D59 |
| Rules | #E8E6DC |
| Octopus and hover | #AE4027 |

## Composition

- **Header** — Keep the full wordmark still. Use a 64 px bar on desktop and 58 px on phones. Reserve the dark button for contact.
- **Introduction** — Give the reader a name, role and one example of the work in two sentences.
- **Feature** — Center a solid rectangular panel over the landscape. The outer grid folds inward to meet the four edges of the panel. Keep grain on the artwork so the text stays sharp.
- **Selected projects** — Crop paintings to 4:5 on desktop and 6:5 on phones. Pair the sphere with yellow and ivory, the books with graph paper, and the bridge with blocks of blue and mint. Put titles and descriptions below the images.
- **About and Blog** — Lead with two short paragraphs and underline the GitHub link. Keep the gear study still and let its edges fade into the page. Show up to three post titles with dates in the Blog column.
- **Links** — Use text and a visible hover or focus treatment. Leave the email address visible and show the résumé only when published.

## Motion

The banner expands from the page margins to the edges of the viewport over the first 340 pixels of scrolling. The panel and grid stay aligned as the valley moves slowly from right to left. The pause control follows the right edge. Browsers without scroll timelines keep the inset frame. Reduced motion keeps the composition still.

## Implementation

[Design tokens](../app/home-tokens.css) · [Layout and motion](../app/globals.css) · [Banner](../app/project-frame.tsx) · [Project art assignments](../app/project-content.ts) · [Homepage](../app/showcase.tsx)

The [ITCH article](../public/writing/itch-replay-engine.html) draws on three separate Cobalt benchmark reports under `docs/evidence/` in that repository. See `order-index-comparison.md`, `combined-quote-scan.md` and `incremental-price-levels.md`. Each result compares two versions on a matched workload.

The [valley](../public/valley.webp) and [gear study](../public/gears.webp) are original Renaissance-inspired illustrations made with the built-in image generation tool. The three new paintings use the same built-in tool. All images are served locally as WebP files.

[Armillary sphere](../public/sphere.webp) · [Library](../public/library.webp) · [Bridge](../public/bridge.webp)

<details>
<summary>Artwork prompts</summary>

**Valley**

Create a single antique Northern Renaissance oil painting in a wide 2:1 panorama, museum-quality reproduction, full-bleed without frame or margins. An old Italian valley from a high viewpoint in the early 1500s, in the manner of the backgrounds of Raphael and Perugino. The main subject is the great luminous powder-blue to muted cerulean sky occupying the top 68%, with elegant sculpted sweeping sunlit ivory cumulus clouds, distinct silhouettes along the upper left and upper right, a broad quiet unbroken blue opening in the middle above the distant haze. The scenery is pushed to the edges: on the far left a dark slender stand of cypress trees and umbrella pine, on far right a small Tuscan hillside town with warm ochre and sienna red tiled roofs and a bell tower above deep olive and sage rolling hills. At the bottom a winding glinting river passing through soft distant layers of receding blue mountains. Leave the central 45 percent of the painting tranquil and atmospheric because type will cover it later. The impression should be fresh, graphic, serene and simple. Soft chalky verdigris blue sky, creamy luminous clouds, faded fresco color with rich earth pigment shadows and antiqued paper tooth, delicate canvas grain and fine old varnish craquelure visible. Restrained soft daylight, timeless, painterly, quiet. No people, no writing, no grid, no graphics, no interface, no lettering or signature, no border. This must look like an archival scan of a centuries-old artwork, not digital art or photography.

**Gears**

A museum scan of a quiet, minimal, authentic Renaissance engineering sketch in faded black and sepia ink on warm pale ivory laid paper, very wide 2:1 crop. A single large composition of about three intermeshing wooden cog wheels in perspective, a horizontal axle with a small pinion, fine cross-hatched teeth, a few loose construction circles and fine compass guide lines, freehand ink, similar to Leonardo da Vinci's studies of mechanical gearing. The main large gear on the left is drawn in a slightly elevated view. An airy sepia line drawing with large negative spaces, elegant sparse ink lines, rich antique texture, cropped at the lower edge and at the right like a detail from an old notebook. No written annotations at all, no numbers, no letters, no watermark, no frame, no extra objects, no interface. No shading in the background.

**Armillary sphere**

Create a single wide 2:1 full-bleed Italian High Renaissance oil painting on panel, circa 1505. Museum scan, tempera-like delicacy, fine aged craquelure and visible pigment, clear warm afternoon light, muted Venetian colors, serene atmosphere, softly receding blue distance. Harmonious, simple composition with one memorable silhouette, legible at small size. Keep the focal subject within the middle 75% of the height. No frame, borders, captions, letters, readable writing, watermarks, modern objects, UI or graphic overlays. A close view of one magnificent brass armillary sphere with intersecting polished antique gold rings and a small earth globe inside, just left of center, on a stone balustrade. In the distance a sunlit Tuscan hillside, dark cypresses, powder blue sky with ivory clouds and pale mountains. Let the sphere occupy about two thirds the image height and glint against the sky.

**Library**

Create a single wide 2:1 full-bleed Italian High Renaissance oil painting on panel, circa 1505. Museum scan, tempera-like delicacy, fine aged craquelure and visible pigment, clear warm afternoon light, muted Venetian colors, serene atmosphere, softly receding blue distance. Harmonious, simple composition with one memorable silhouette, legible at small size. Keep the focal subject within the middle 75% of the height. No frame, borders, captions, letters, readable writing, watermarks, modern objects, UI or graphic overlays. A scholar’s library in a Florentine study. A small stack of heavy leather bound codices in oxblood red, faded ochre and dark green with brass clasps, beside one open vellum book, seen close across a wooden desk. Center the richly tactile page edges, bindings and folds. Warm amber light cuts in from a narrow arched window at left with a glimpse of sky. Rows of shelves in umber shadow recede behind. Intimate, restrained, no people.

**Bridge**

Create a single wide 2:1 full-bleed Italian High Renaissance oil painting on panel, circa 1505. Museum scan, tempera-like delicacy, fine aged craquelure and visible pigment, clear warm afternoon light, muted Venetian colors, serene atmosphere, softly receding blue distance. Harmonious, simple composition with one memorable silhouette, legible at small size. Keep the focal subject within the middle 75% of the height. No frame, borders, captions, letters, readable writing, watermarks, modern objects, UI or graphic overlays. A graceful ochre stone bridge with three rounded arches stretching across a calm blue green river, and its reflections in the water. A few pale towers with terracotta roofs along one bank, an umbrella pine at right and misty green hills beyond, pearly clouds in a light blue sky. A low view from just above the water, with the bridge across the middle of the scene as the clear focus. No people.

</details>
