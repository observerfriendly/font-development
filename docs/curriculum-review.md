# Curriculum review: Font Development (December 11, 2026)

Scope: the live site (`observerfriendly/font-development`), the 11 videos, and the target role (government publishing: Type 1 → OpenType migration, XML/XSLT, XPP composition).

> **Decision (Dec 11):** no dedicated XSLT lessons — XSLT is introduced organically inside the lessons that already use XML (TTX, UFO/designspace, publishing). Sections 2–3 below are superseded on that point. **Done:** problems 1 and 2 fixed with a data-driven `MODULE_LESSONS` map (lesson numbers unchanged; TTX sits in Module 02, Module 09 has two lessons). Problem 5: add a short install step to L07 instead of moving lessons.

## 1. What's broken now

| # | Problem | Where | Effect |
|---|---|---|---|
| 1 | **Lessons sit in the wrong modules.** The dashboard puts exactly 3 lessons in each module (`app.js` ~L183, `n = m*3 + j`). Adding Lesson 06 pushed every later lesson along by one, but the module titles didn't move with them. | Dashboard grid | L10 *Multiscript* sits in "Python and FontTools", L13 *Automated inspection* in "OpenType intelligence", L16 *Ligatures* in "Variable typography", L19 *Responsive type* in "Font production", L22 *QA* in "Text rendering", and L25 *Rasterization* in "Web typography". |
| 2 | **Breadcrumbs disagree with the grid.** The lesson metadata (`crumb: 'Module 04'` and so on) was written by hand, and the `MODULES` list was never updated to match. | `LSN` table | A lesson's header can name a different module than the dashboard does. |
| 3 | **Nothing covers XML.** TTX (L07), UFO `.glif` files and `.designspace` files (L20), and every publishing pipeline are XML, yet no lesson teaches XPath or XSLT. | Gap | The learner can read a TTX dump but can't query it or transform it, and that is exactly the job skill. |
| 4 | **The course stops at the font file.** Type 1 → OT (L06) explains the conversion but not the *acceptance*: proving the new font sets the same pages. | Gap | It misses the job's core task: swap fonts in a composition system without reflowing the documents. |
| 5 | **L07 TTX needs FontTools installed,** but the engineering environment isn't set up until L11. | Prerequisite order | Learners hit "command not found" four lessons too early. |

## 2. Proposed structure

Modules can hold different numbers of lessons, so the grid is driven by data and no longer by `m*3+j`. **New** marks a new lesson. Everything else keeps its content, with new numbers.

| Module | Lessons |
|---|---|
| 01 Typographic architecture | 01 Glyph anatomy · 02 Ink bounds and side bearings · 03 Curves and overshoot |
| 02 Font file architecture | 04 TTF, OTF and WOFF2 · 05 OpenType tables · 06 Type 1 → OpenType |
| 03 **Fonts as data** | 07 Engineering environment *(moved up from L11; fixes problem 5)* · 08 Inspecting fonts with TTX · **09 XPath: finding things in font XML** · **10 XSLT: transforming font XML** |
| 04 Unicode and writing systems | 11 Characters, codepoints and glyph IDs · 12 cmap and script coverage · 13 Multiscript typography |
| 05 Python and FontTools | 14 Reading and modifying metadata · 15 Automated font inspection |
| 06 OpenType intelligence | 16 GSUB · 17 GPOS · 18 Ligatures and features |
| 07 Variable typography | 19 Axes and masters · 20 Variation tables · 21 Responsive and kinetic type |
| 08 Font production | 22 UFO and designspace *(reuses XPath and XSLT on `.glif` files)* · 23 Fontmake · 24 QA and validation |
| 09 Text rendering | 25 HarfBuzz · 26 Clusters and positioning · 27 Rasterization and hinting |
| 10 Web delivery | 28 Subsetting and unicode-range · 29 Performance and delivery |
| 11 **Publishing systems** | **30 XML publishing pipelines** (XML → XSLT → composition) · **31 Fonts in a composition system** (XPP font setup and metrics) · **32 Migration acceptance** (Inventory → Decode → Map → Rebuild → Validate → Compose → Accept, from the Codex pipeline) |
| 12 Creative engineering | 33 Generative typography · 34 Font inspection tool · 35 Final project: a Type 1 → OT migration with an acceptance report |

That is 35 lessons, 6 of them new.

## 3. The XSLT lessons

- **09 XPath.** *Metaphor:* XPath is a street address for a piece of the XML tree. *Hands-on:* run `xmllint --xpath` on the learner's own TTX dump to find the family name, the `xAvgCharWidth` value and every glyph wider than 600 units. *Focus pill:* Must know, ●●○.
- **10 XSLT.** *Metaphor:* XSLT is a mail-merge template; the XML is the mailing list. *Hands-on:* write one stylesheet that turns a TTX dump into an HTML "font spec sheet" (names, metrics, coverage table), then a second that compares the specs of two fonts, which is the start of migration acceptance. It runs on `xsltproc` (XSLT 1.0, preinstalled on macOS), with a Saxon note for 2.0/3.0. *Focus pill:* Must know, ●●○.
- **30 XML publishing pipelines.** This reuses lesson 10 on document XML instead of font XML: the same skill, now applied to the job's real input.

## 4. Videos after renumbering

| Video | Lessons |
|---|---|
| Ep01 | 01–03, 06 |
| Ep02 | 04, 05, 08 |
| Ep03 | 11, 12, 16 |
| Ep04 | 02, 17, 26 |
| Ep05 | 06, 18, 23 |
| Ep06 | 15, 24, 25, 27 |
| Ep07 | 29 |
| Ep08 | 19, 20 |
| Ep09 | 21 |
| Ep10 | 04, 29 |
| Ep11 | 28, 29 |

New lessons 09, 10 and 30–32 have no video yet; an "XML and XSLT for font engineers" episode would be Ep12.

## 5. Decisions needed

1. Should the course use this structure (35 lessons, 12 modules, modules of different sizes), or stay at exactly 30 lessons by merging pairs?
2. Lesson 31 covers XPP, which is proprietary. Do you have GPO or XPP documentation to base it on? Without it, the lesson stays at the concept level: font tables, metric files and reflow risk.
3. Should XPath and XSLT be two lessons (recommended) or one?

Once these are answered, the build order is: data-driven grid (fixes 1 and 2) → renumbering → video wiring → L09 and L10 → the Publishing module.
