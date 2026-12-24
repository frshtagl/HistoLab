# HistoLab · Thyroid
A responsive, Apple-inspired histology LMS prototype. No dependencies. Node 22+.
Includes seven deep-study reading units (28 teaching sections with sources, objectives, reasoning checks and separate local unit progress), six actual H&E micrographs, zoom/pan/landmarks (including keyboard navigation), external Histology Guide MH 151, nine guided comparison micrographs linked to University of Utah WebPath, four interactive maps (including an original sectional follicular polarity diagram), 66 source-linked MCQs (all with option-by-option rationales, selectable topic sets, persistent focus review, per-question bookmarks, and missed-question retries), a 20-question shuffled mock exam (8 structure, 6 function, 6 clinical; saved draft, flagging, explicit submission and topic-level/option-level review), six real-image practical spotter stations (18 marks, locally self-assessed), twenty-nine spaced-recall cards, dark/light modes, always-visible seven-section mobile navigation, a nine-lesson Listening Studio (27 original transcript sections, local device voice selection, speed controls, pause/resume and copyable transcripts), and a Gemini-ready tutor. Learning progress is browser-local. Per-question tracking begins at v0.11; older best scores are retained. Correcting a missed question removes it from the persistent missed queue; bookmarks remain until explicitly removed. This is not a multi-user gradebook, clinical diagnostic tool, or calibrated microscope.

The Listening Studio never starts playback automatically and only makes English voices that the browser marks local available. If your device has no local voice, transcripts remain fully readable; no generated recordings or external audio service are required. Listening review progress is browser-local.

## Run
```sh
npm run build
npm test
npm start
```
Open http://127.0.0.1:8787. For Gemini, create a key on your own Google AI Studio account (https://aistudio.google.com/app/apikey) and configure **server-side** GEMINI_API_KEY as an environment variable in a private runtime. A local environment file may be loaded with `node --env-file=.env server.mjs`; never commit it or distribute it. The optional GEMINI_MODEL override selects an available text model. Provider limits, charges and processing terms apply. With no key, the app offers a clearly labeled curated helper; no API calls occur. The end-to-end live key test requires an owner-supplied secret. Only run the key-enabled service on loopback or with a private/authenticated deployment, not a public server. Per-instance rate limiting is not a global billing control. The worker and loopback server cap incoming request bodies at 4 KiB; invalid questions are rejected before contacting Gemini.

## Scientific and image sources
- [Dom et al. human embryonic thyroid transcriptomics](https://pmc.ncbi.nlm.nih.gov/articles/PMC8270686/) (conception-based age convention); [Johansson et al. C-cell lineage evidence](https://pubmed.ncbi.nlm.nih.gov/26395490/) (direct mouse lineage tracing); [human fetal thyroid morphometry](https://pubmed.ncbi.nlm.nih.gov/1504461/); [ectopic thyroid histopathology](https://pmc.ncbi.nlm.nih.gov/articles/PMC5822907/); [Endotext fetal maturation](https://www.ncbi.nlm.nih.gov/books/NBK279032/).
- [Histology Guide, MH 151](https://histologyguide.com/slideview/MH-151-thyroid/13-slide-1.html)
- [University of Leeds](https://histology.leeds.ac.uk/home/glandular/thyroid/)
- [Duke University](https://histology.oit.duke.edu/NormalBody/Endocrine/Endocrine.html)
- [Indiana University](https://vmicro.iusm.iu.edu/hs_vm/docs/lab13_4.htm)
- [Endotext: Thyroid hormone synthesis and secretion](https://www.ncbi.nlm.nih.gov/books/NBK285550/)
- [Endotext: Graves disease](https://www.ncbi.nlm.nih.gov/books/NBK285567/), [Hashimoto thyroiditis](https://www.ncbi.nlm.nih.gov/books/NBK285557/), [Subacute thyroiditis](https://www.ncbi.nlm.nih.gov/books/NBK285553/)
- [WHO thyroid tumor classification 2022 update](https://pmc.ncbi.nlm.nih.gov/articles/PMC9633223/) and [thyroid FNA, Endotext](https://www.ncbi.nlm.nih.gov/books/NBK285544/)
- [WebPath endocrine pathology](https://webpath.med.utah.edu/ENDOHTML/ENDOIDX.html) (linked examples; no external pathology images copied)
- [Educational Case: developmental neck masses](https://pmc.ncbi.nlm.nih.gov/articles/PMC6876162/)
- [Endotext: thyroid microanatomy](https://www.ncbi.nlm.nih.gov/books/NBK285554/), [The Spectrum of Endocrine Pathology](https://pmc.ncbi.nlm.nih.gov/articles/PMC10024030/), and [thyroid immunohistochemistry](https://pmc.ncbi.nlm.nih.gov/articles/PMC10266214/)
- [Gemini API](https://ai.google.dev/gemini-api/docs/text-generation)
- Real H&E images: Berkshire Community College Bioscience Image Library, CC0 1.0. Resized, not otherwise modified. Source pages linked inside the app.
  - https://commons.wikimedia.org/wiki/File:Follicular_Arrangement_of_the_Human_Thyroid_Gland_(46560660225).jpg
  - https://commons.wikimedia.org/wiki/File:Follicular_Arrangement_of_the_Human_Thyroid_Gland_(47435785522).jpg
  - https://commons.wikimedia.org/wiki/File:Scalloped_Colloid_in_Follicles_of_the_Human_Thyroid_Gland_(47435785862).jpg

The original-image magnifications are not calibrated display magnifications. C cells are not labeled as definitively identifiable in routine H&E. Abnormal functional activity is a teaching correlation, not diagnosis.

## Portability and roadmap
The entire app is contained in this folder. A later standalone repository can copy its contents without depending on the 3D model library. Preserve the asset credits above, package scripts, the worker and server, and the browser-storage key `histolab.v1` when moving. Private hosting configuration and API secrets must stay out of public source. Browser-local progress belongs to the current site origin; changing only the Git repository does not change the origin, but moving to a new hostname does not automatically transfer progress.

Mock exam drafts and last completed attempts are saved on the current device. Only explicit submission records answered items in personalized practice; blanks reduce the exam score but are not recorded as attempts. Mock best is separate from full-bank best.

Next priorities: deeper histology reading and microscopy practice, richer branching diagrams, accessible review tools, and offline-friendly study resources. Use source-reviewed educational content and verify mobile and desktop interactions before each release.

## PlantUML visual atlas (v0.16)
Five locally rendered diagrams (two mind maps, three flowcharts) are provided in `diagrams/` as editable `.puml` and ready-to-use `.svg` files. Open Mind map → PlantUML diagram atlas to read, zoom, download and review. Each has a text equivalent and references; the specimen flowchart is educational rather than a diagnostic protocol. Generated SVGs use a fixed white canvas for lecture reuse and contrast in both themes. No runtime PlantUML server is used.

To regenerate with Java 11+ and PlantUML 1.2025.10, obtain the official PlantUML jar from https://plantuml.com/starting and run:
```sh
java -Djava.awt.headless=true -jar /path/to/plantuml.jar -failfast2 -nometadata -tsvg diagrams/*.puml
npm run build
npm test
```

Standalone repository: https://github.com/frshtagl/HistoLab. The original models---3D branch remains intact as a historical backup. No API keys, private hosting files or device progress are included.

## Case conference (v0.17)
Six staged fictional cases connect thyroid histology to functional evidence, specimen limitations, histochemistry and embryology. Each has three sequential decisions, rationales for every option, a final reference-linked debrief and local draft/completion records independent of quiz or mock-exam scores. No patient data, real clinical decisions or additional external API calls are involved. Cases include a destructive versus synthesis mechanism, the follicular tumor capsule interface, stromal amyloid and lineage evidence, and ectopic thyroid with retained differentiation. Source references are provided after each case.

## Expanded virtual microscopy (v0.18)
Six actual H&E fields, including newly embedded thyroid capsule and two parathyroid fields, make direct tissue comparison possible. Four guided comparisons support independent digital zoom, selection of either field, optional guide notes and deep links into the labeled viewer. A separate six-item ringed-landmark challenge uses reviewed coordinates on actual images, immediate explanations and a separate best score. Fields have different original magnifications and are not registered or calibrated to a shared display scale.

New images are from Berkshire Community College Bioscience Image Library, CC0 1.0, source-linked in the app. Downloaded original Commons images and resized/re-encoded to 1300 × 733 for web delivery; no synthetic structures or anatomical modifications:
- https://commons.wikimedia.org/wiki/File:Capsule_of_the_Human_Thyroid_Gland_(32534056467).jpg (40×)
- https://commons.wikimedia.org/wiki/File:Adipocyte_Proliferation_in_Adult_Parathyroid_Gland_(32580624797).jpg (100×)
- https://commons.wikimedia.org/wiki/File:Adipocytes_in_Adult_Parathyroid_Gland_(46621204125).jpg (400×)

## Portable study progress (v0.19)
Learn → Study progress & backup shows the current study record and exports a versioned JSON snapshot. The file contains only known learning-state fields, not the tutor conversation, credentials, or account identity. Import is entirely local, limited to 256 KiB, strictly validates known IDs, numeric limits and data structure, previews current versus backup records, and requires explicit confirmation before replacing browser storage. Export the current record before restoring if you want to preserve it. Replacement is intentional: merging two snapshots could duplicate attempts or silently overwrite an exam draft. Invalid files, cancellation and storage failures do not replace current progress. Backups are portable between compatible versions with the same known content IDs; future versions should retain IDs or provide migration. Recall card indices remain stable and must not be reordered.

## Public GitHub Pages edition (v0.20)
This repository already contains a static, browser-ready application; GitHub Pages can serve it directly, without a tunnel, account login for visitors, build system or secret. The repository owner enables **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main → Folder: /(root) → Save**. The expected URL is https://frshtagl.github.io/HistoLab/ (live only after Pages is enabled and deployment succeeds). The root .nojekyll file keeps all static assets intact. Subsequent main-branch changes republish through Pages.

All learning modules, quizzes, virtual slide assets, PlantUML downloads, browser-local progress/backup and optional on-device read-aloud work in the static edition. The live Gemini backend is intentionally not called on github.io, and the tutor uses curated offline answers instead. Static hosting must never include API credentials or private Site configuration. Study storage is origin-local; use the manual JSON backup to transfer your progress from the private hosted edition. No ChatGPT credentials are needed for the public edition. For a private local LAN or Cloudflare-hosted server, clone the public repo, run npm run build, then npm start; secure any live Gemini access separately before publishing.


## Three-edition textbook figure reference atlas (v0.21)
Mind map → Textbook figure index includes 24 original teaching annotations, indexed by book, exact edition, printed figure or plate number and printed page, with source-specific specimen and interpretation notes, search, edition filters and related HistoLab visual/lesson links. References reviewed: Junqueira’s Basic Histology 16e, chapter 20 pp 430–434; Ross & Pawlina, Histology 7e, chapter 21 pp 757–765 and Plate 83 pp 784–785; Eroschenko, diFiore’s Atlas 12e, chapter 19 pp 463–469. Only bibliographic citations and paraphrased, newly authored teaching content are published; supplied PDFs, their images and captions are not included. Related HistoLab figures are original or separately licensed, not claimed to be the referenced textbook plates.

Four new locally rendered PlantUML SVG/source pairs cover ultrastructural orientation, lysosomal versus experimentally supported intact Tg transport, thyroid regulatory feedback, and section/processing pitfalls. Seven deep units, 66 original questions (8 new), 29 recall cards (4 new), and eight transcripts (one new) now integrate complementary textbook observations, with caveats for older formulations, animal specimens and lineage confirmation. Experimental megalin routing from PMID 10702280 and 14657389 is not presented as a quantified human pathway. Existing learner IDs, scores and backup schemas remain compatible.

Listening Studio now switches source-linked SVG diagrams or authentic H&E companion images with each of the 24 sections. Learners can read the visual explanation as text, open the full atlas or microscope, download vectors, and optionally include visual notes in their own-device read-aloud. No audio is generated or played automatically, and no voices or notes are sent to a server.

## Local study search (v0.22)
Search across the whole thyroid module with ranked, diacritic-insensitive multi-term matching and eight category filters. Learning sections, PlantUML and interactive maps, edition-specific figures, authentic/linked microscopy, listening sections, question stems, fictional case objectives and sources are indexed locally. Results link to the relevant reading section, figure, diagram, slide, listening section or a one-question practice session; answers/options/case outcomes are never indexed or exposed by search. No tutor input, quiz progress or external requests are used. Search text stays in session memory, and a result can be revisited without losing the current query. Public GitHub Pages hosting remains compatible.

## Interactive follicular sectioning lab (v0.23)
Virtual microscopy → Sectioning lab contains an original, dimensionless geometric demonstration of a plane crossing two concentric spheres (epithelial shell and colloid-filled lumen). Change depth with a keyboard-operable slider or presets: central and off-centre cuts contain lumen; a peripheral cut may form a solid-appearing epithelial profile; a plane beyond the outer radius misses the follicle. The neighboring field uses five distinct radii and depths, yielding different silhouettes at the same section plane. An optional artificial colloid retraction illustrates a processing gap without altering the lumen or implying disease. Three formative predictions reinforce the distinction between observation and inference; these do not alter ordinary quiz marks. The real reference field is separately attributed to Berkshire Community College, CC0, not a registered reconstruction of the schematic. Sources: Ross & Pawlina 7e Plate 83, pp. 784–785; diFiore 12e Figs. 19.6–19.7, pp. 464–465. Geometry is tested at 231 plane offsets. This interactive lab is not calibrated tissue, a diagnostic test, or a numerical model of human physiology.

## Actual textbook PDF viewer (v0.24)
Mind map → Textbook figure index → Open original figure (local PDF). Select one of the same three chapter extracts on your device (Junqueira chapter 20, 26 PDF pages; Ross/Pawlina chapter 21, 48 PDF pages; diFiore thyroid chapter extract, 12 PDF pages). The 24 figure/panel records have verified physical PDF-page mappings, distinct from printed textbook pages. For full books or different chapter extracts, adjust the physical page manually. The browser reads the selected PDF locally and uses a tab-local Blob URL with a page fragment. The browser's own PDF renderer displays the original document when embedded viewing is supported; an explicit Open PDF in new tab fallback and page number are provided for mobile or unsupported readers. HistoLab does not upload, persist, redistribute, parse, or save the selected book or filename; the tab can remove/revoke a local file, and reloading releases the session. Only the source-page index and original explanatory teaching text are in the public app and repository. Browser PDF-viewer support and page fragments may vary.

The Listening Studio also links relevant original book figures alongside its synchronized diagrams. When a matching chapter is already loaded in the current tab, the original page opens locally in a new tab; otherwise the learner is directed to select that chapter in the textbook viewer. The native PDF panel can expand to full content width.

## Textbook oral practical (v0.25)
Each of the 24 edition-specific figures has its own original oral examination prompt and expandable answer. The atlas is directly accessible from the home page and virtual microscope. A private edition with authorized local figure assets supports 1× / 1.5× / 2× / 3× digital fit-width zoom, scroll inspection, and an original-size view. The public edition continues to show only bibliographic and original study notes, with learner-selected local PDFs; its asset map is empty. Zoom is digital, not true optical magnification. Animal specimens and diagnostic caveats remain identified.

## Cross-edition comparison lab (v0.26)
The textbook figure atlas links to ten guided comparative practicals using twenty distinct panels. Each comparison asks for a visual observation before revealing an original explanation and a key distinction or clinical caveat. The private edition shows the original images in paired scrollable panels with independent 2× digital enlargement and full-size image links. The public edition has the same original study prompts and source references, but opens learner-selected local PDFs through the existing viewer. Comparisons include normal/stimulated follicular lining, TEM polarity and C-cell granules, species limitations, parathyroid cell populations, hormone trafficking, tissue interfaces and sectioning artifacts.

## Blender 3D anatomy studio (v0.27)
The original Blender follicle cutaway is accessible from the dashboard and virtual microscope. Five interactive landmarks identify colloid, simple follicular epithelial layer, nuclei, basal lamina and external capillary vessels. A short silent camera-motion study is learner-started, with native play/pause controls and still-image fallback. The design is schematic, not a micrograph or measured reconstruction; motion is camera movement rather than biological morphogenesis. Scientific teaching basis: Junqueira 16e figure 20–19; Ross/Pawlina 7e figures 21.14–21.15; University of Leeds thyroid histology and Endotext thyroid hormone synthesis. Original assets only: no textbook images are included in the public render. Reproduce with Blender 4.x: `blender -b -t 8 --python scripts/render-follicle.py -- /tmp/follicle still` or `animation`; encode frames 1–36 to silent 720×480 MP4 using FFmpeg, then optimize the still to JPEG. Browser requests support byte ranges for video playback.

## Hormone-transport motion graphic (v0.28)
A six-stage original schematic animates iodide uptake, apical transport, Tg secretion, iodination/coupling, Tg recovery and lysosomal processing, and basal hormone release with iodide recycling. The same cell topology remains visible across all stages. Static directional arrows and textual explanations are always available; optional SVG particles start only on a learner's explicit play command and support pause/reset. Visual motion, geometry and rates are conceptual rather than quantitative. Linked from the new Blender studio, virtual microscopy and selected listener visuals. Scientific basis: Rousset et al., Endotext, Thyroid Hormone Synthesis and Secretion (https://www.ncbi.nlm.nih.gov/books/NBK285550/), Junqueira 16e Fig 20–21 and Ross/Pawlina 7e Fig 21.17.

## Sketchfab interactive model gallery (v0.29)
Five creator-hosted educational models cover gross and microscopic thyroid structure, UFMG academic anatomy, neck context, an imaging-associated gland model, and a hypothyroidism teaching sculpture. Models were selected from public Sketchfab search API metadata on Dec 24, 2026. Each has attribution, a teaching caveat, focused observation tasks and links to related HistoLab material. The viewer is opt-in (no external request until Load 3D viewer), sandboxed with the provider’s required flags; it is unloaded when the learner changes models or selects Unload. Native Sketchfab controls and source attribution remain intact. No model files or thumbnails are redistributed. The same-origin script and connection policies remain unchanged; only the official Sketchfab iframe origin is added. Larger models may take time on mobile; the original model page is always available as a fallback. Official viewer docs: https://sketchfab.com/developers/viewer and https://sketchfab.com/developers/viewer/initialization.

Embed QA: the checked UFMG and gross-microanatomy iframe previews showed their actual Sketchfab model titles and images; the cloud test browser returned a generic error when starting the 3D renderer, so interactive rotation has not been verified there. The original-page fallback and unload control remain available.

## Visual study search (v0.30)
Search now indexes twelve 3D/motion experiences (the follicular cutaway, six transport stages and five opt-in Sketchfab models) plus ten cross-edition comparison practicals. Each search result opens the exact scene or pair. Model metadata is local; a search never loads a streaming viewer. Comparative practice answers are not indexed.

## Parathyroid three-dimensional comparison (v0.31)
Original Blender schematic of adult parathyroid cellular cords, chief cells, oxyphil cells, stromal adipocytes, and intercord capillaries. Four camera-projected labels can be toggled; a real CC0 H&E image connects the model to microscopic appearance and two practical checks test architectural reasoning. No quantitative stereology is implied. Reference: [University of Leeds thyroid and parathyroid histology](https://histology.leeds.ac.uk/home/glandular/thyroid/) and [Indiana University endocrine atlas](https://vmicro.iusm.iu.edu/hs_vm/ppt/endocrine_students.pdf#page=16). Reproduce the render with `blender -b -t 8 --python scripts/render-parathyroid.py -- OUTPUT_DIR`; convert the generated still to JPEG. The original render is searchable, locally hosted, and does not contact Sketchfab.

## Clinical diagnostic reasoning (v0.32)
Two new fictional three-stage cases distinguish a parathyroid focus from other thyroid-region endocrine tissues and compare reactive nuclear changes with a distinct suspicious papillary proliferation. A new locally rendered PlantUML lineage diagram connects morphology, complementary immunostains and their limitations; no stain alone establishes malignant behavior. Six cases, 18 decisions and ten PlantUML diagrams are now included. Primary study references: [GATA3 in parathyroid tumors](https://pubmed.ncbi.nlm.nih.gov/25046229/), [PTH/GATA3/PAX8 in parathyroid lesions](https://pubmed.ncbi.nlm.nih.gov/33566340/), [Parathyroid cytological immunomarkers](https://pubmed.ncbi.nlm.nih.gov/37042181/), and [Thyroid cytology–histology diagnostic pitfalls](https://pubmed.ncbi.nlm.nih.gov/18713250/).

## Visual learning library (v0.33)
A dedicated visual browsing route organizes 64 individual learning entries into authentic microscopy, original PlantUML diagrams, 3D/motion, book references and cross-edition comparisons. Six curated highlights form a suggested starting pathway. Locally hosted visual previews load lazily; the gallery itself does not load third-party embeds or textbook crops. Each card links to the existing full teaching experience.

## Printable comparative histology worksheet (v0.34)
Four paired-field stations (12 original reasoning tasks) use six authentic CC0 microscopy fields and an original Blender teaching visual. Student questions and instructor answers live in separate view modes, with source credits and key references. Browser printing isolates the worksheet, uses white backgrounds and page-breaks between stations; learners may save as PDF using the system print dialog. No textbook crops, external viewers, student data or credentials are included.

## Advanced listening and visual synchronization (v0.35)
Nine lessons now include 27 source-linked original transcript sections. The new comparative lineage lesson connects architecture, cellular vs nuclear immunostain location, and multidisciplinary interpretation. It uses authentic H&E, the original Blender parathyroid render, and the PlantUML lineage flowchart. Three hormone synthesis sections now show stage-specific static motion schematics, with direct links to learner-started animation; the listener does not autoplay either audio or motion. The text transcript download is generated from the same source content.
