# HistoLab · Human Histology Atlas
A responsive, Apple-inspired learning atlas with original diagrams, authentic linked specimens, explained practice, and local learning progress. Node 22+, no runtime dependencies. The thyroid studio remains the complete original module and the Atlas catalogue now organizes basic tissues and organ-system histology. Module and question totals are calculated by the application rather than fixed in the README. This is a teaching atlas, not a clinical diagnostic system.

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

## Advanced assessment: trafficking and stain interpretation (v0.36)
Eight new nonduplicative mechanism and interpretation questions increase the bank to 74, each with four option rationales, stable IDs and primary research citations. They distinguish membrane localization from total protein expression, adaptation to excess iodide in rats, MCT8-associated hormone secretion in mice, paired PTH/GATA3 and reagent-dependent PAX8 results, CK19 overlap, the limited exclusion value of absent amyloid and shared neuroendocrine markers. The experimental findings are explicitly distinguished from human clinical inference. Existing student progress and the 20-item balanced mock remain compatible.

## Immunostain localization and controls lab (v0.37)
A new original interactive diagram compares three idealized normal endocrine reference fields: thyroid follicles, a parafollicular cell group, and parathyroid cords. H&E plus Tg, calcitonin, PTH and GATA3 modes illustrate the distinction between extracellular, cytoplasmic and nuclear reaction. A failed positive control removes target color and explicitly marks an ineffective run; three interactive tasks exercise compartment and quality-control interpretation. The schematic is not a patient specimen, quantitative visualization, or diagnostic panel. References include the CAP IHC topic center and primary parathyroid immunohistochemistry studies. The visual atlas and local search link to the lab, and two misplaced Histology Guide links now resolve by source ID rather than catalogue position.

## Linked whole-slide boundary practical (v0.38)
A real paired H&E virtual microscopy exercise links to Histology Guide Look Alike 24 and the MHS 209 annotated composite; all five responses are committed before the result is shown. Assess tissue identity, boundary architecture, distinguishing features and limits of developmental inference. The source may disclose tissue names in its metadata, so this is guided self-assessment rather than a secured exam. The optional guided reveal links ordinary thyroid, parathyroid and thymus reference slides. Text-only descriptive fallback is explicitly schematic; original scans stay on the provider and are neither copied nor embedded. The atlas and local search link directly to the practical.

## Reproducible release handoff (v0.39)
The shared runtime manifest now drives both the build and a checked source+asset ZIP exporter. Explicit public/private editions fail closed on a mismatched textbook image map, and every included file has a SHA-256 checksum. Handoff packages exclude real credentials, host-specific config, build output and learner data. MIGRATION.md documents a safe fresh extraction test, public fast-forward workflow, separate private-repository migration, and private hosting requirements. This prepares the eventual final handoff without changing current site sharing or publishing textbook imagery.

## Serial tumor-interface reasoning lab (v0.40)
Four new original schematic stations demonstrate 12 hypothetical section planes across incomplete capsular protrusion, clear transgression, loose vascular material and an illustrative vessel-wall crossing with thrombotic material. The slider changes section depth, not developmental time. Labels, textual alternatives, source-reviewed interpretation questions and caution about disputed criteria/sampling are available without external viewers. The CAP thyroid resection protocol v4.4.0.0 and primary studies on pseudoinvasion, serial reconstruction and vascular invasion support the teaching explanations. These are original diagrams, not actual specimens or diagnostic rules.

## Guided study sessions (v0.41)
Four goal-based pathways organize existing learning material into distinct practical sequences: foundations, structure–function, clinical morphology and developmental lineage. Each study path has suggested durations, deep links, a curated 4–6 question retrieval session, and progress derived from the existing device record. Untracked visual activities are labeled self-guided rather than counted automatically. Attempts reuse stable MCQ IDs; existing backups and mock exam structure remain unchanged. No new learner data is collected or transmitted.

## Source-hosted electron microscopy atlas (v0.42)
Four guided stations link five verified Histology Guide EM specimens: RD 219 follicular-cell TEM, EM 188 C-cell TEM, EM 317 fractured canine follicle SEM, and EM 263 canine vascular cast with EM 262 monkey comparison. Distinct observation tasks, source specimen and sampling metadata, one interpretation question per station, and explicit imaging/preparation limitations support a progression from organelle localization to surface and vascular topology. The source images remain with their institution; no copied images or external embeds are loaded. Search and the visual atlas index every station.

## Evidence-based microscopy assessment (v0.43)
Eight original advanced questions (total 82) test compartment identification, imaging preparation limitations, source calibration, prior procedure artifact, WHO 2022 angioinvasive classification, disputed vascular appearances and low-positive IHC controls. Each offers four independent rationales and a source. The new locally PlantUML-rendered microscopy evidence flowchart contrasts section, surface, cast, stains and sampling (11 editable diagrams in total), with a direct link from the EM atlas.

## Original 3D folliculogenesis teaching scenes (v0.44)
Three independent Blender cutaway stage renders contrast pre-colloid precursor clusters, a transitional extracellular cleft and an organized nascent colloid-containing follicle. The 7–9 and 10–11 week intervals use conception-based age from human thyroid developmental literature; the cleft stage is qualitative and not assigned a specific week. These are illustrative geometries, not specimen reconstructions or inferred exact cell trajectories. Each stage has source-linked explanation and a self-check; the early organized follicle is the synchronized companion for the developmental listening lesson. Reproduce images with blender -b -t 8 --python scripts/render-folliculogenesis.py -- OUTPUT_DIR; output includes a three-scene editable Blender file. The website and release export retain the compact stills and reproducible script.

## Inherited thyroid synthesis defects: visual listening lesson (v0.45)
A tenth three-part lesson contrasts NIS, TPO/DUOX and thyroglobulin-related dysfunction, explains why a stimulated gland may grow despite reduced hormone output, and distinguishes tissue architecture from functional and molecular evidence. Two new locally rendered, editable PlantUML flowcharts and the existing feedback diagram accompany the sections. Primary human variant studies, a 21-case morphological study and the ENDO-ERN consensus support the teaching text; these correlations are not diagnostic criteria. All 30 sections remain available as a text transcript with optional learner-initiated local speech.

## Dyshormonogenesis evidence conference (v0.46)
Two original three-decision cases extend the visual lesson into histopathological reasoning: compartment-specific thyroglobulin retention and fibrosis/atypia that can mimic tumor invasion. Four new MCQs test human variant-study evidence, including NIS translation, familial TPO organification, longitudinal DUOX2 phenotype and TG secretion/phenotype variation. These are source-linked, variant-specific teaching examples, not diagnostic or treatment instructions. Eight clinical cases and 86 MCQs now reuse the existing local progress structure.

## Matched thyrocyte ER retention cutaways (v0.47)
An original pair of 960×720 Blender renders shows the secretory-pathway compartment in a polarized thyrocyte: thin versus distended rough-ER cisternae, symbolic Tg cargo, Golgi, apical vesicles and the extracellular lumen. The comparison is schematic, not a reconstruction, specimen or quantitative assay; human primary studies of intracellular retention motivate the comparison. The annotated color key, formative check, normal TEM link and staged retention case support evidence-based interpretation. Reproduce both images and two named editable scenes with blender -b -t 8 --python scripts/render-tg-retention.py -- OUTPUT_DIR.

## Recall studio redesign (v0.48)
Four topic decks organize all 35 recall cards by content, with six new source-linked evidence and mechanism prompts. The desk displays new, returning and future review dates, offers 5/10/all eligible cards, preserves overdue priority and supports practice-only sessions without altering the schedule. Reveal before self-rating; skipping does not change a due date. The original numeric card IDs and timestamp backup schema are preserved, so existing revision dates remain valid.

## Complete human histology atlas foundation (v0.49)
The root now opens a modular atlas catalogue, while every existing thyroid deep link remains available. The first basic-tissue unit contains seven original epithelial section drawings, source-linked observation tasks in seven institutional virtual specimens, a locally generated editable PlantUML classification flowchart, four readings, learning objectives, eight independently explained MCQs and optional learner-initiated local speech for identification points. Module review and quiz scores are included in the portable backup; previous thyroid data keeps its original identifiers. Planned modules are explicitly labeled and have no fake lesson links.

## Glandular epithelial histology (v0.50)
Epithelium now has two linked units in the atlas registry. The second unit compares six original glandular topology schematics, six source-hosted histology contexts, four readings and eight explained MCQs. It distinguishes branching ducts from branching secretory end pieces, serous from mucous appearances, multicellular vs unicellular and exocrine vs endocrine organization, and product-dependent secretory mechanisms. The editable PlantUML flowchart contrasts the independent classification axes. The reusable module renderer handles both units and stores separate review/quiz records in the same backward-compatible backup format.

## Epithelial ultrastructure and clinical correlations (v0.51)
Third epithelial unit links the junctional complex, desmosomes, hemidesmosomes, gap junctions, brush border, motile cilia and stereocilia to source-hosted TEM/SEM or histology specimens. Seven original geometric diagrams provide topology/cytoskeletal explanations and an editable PlantUML mindmap summarizes domains. Eight explained questions and the source-reviewed clinical reading contrast cell–cell and cell–matrix blister separation and the distinction between ciliary structure and motion in human DNAH11-associated disease. These examples are educational, not diagnostic algorithms. All three epithelial units use separate stable review records.

## Connective tissue proper (v0.52)
The new available connective-tissue module at `#atlas/connective` introduces seven original architecture diagrams, seven linked Histology Guide specimens, four readings, eight explained MCQs, a PlantUML classification mind map, and separate local progress. It distinguishes fiber orientation from tissue section plane, reticular dermis from reticular fiber networks, appropriate silver/elastic stains, and brown-adipocyte morphology from UCP1/functional evidence. The atlas catalogue now has three available tissue or organ modules; cartilage, bone, muscle and nervous tissue are explicitly still planned.

## Cartilage atlas (v0.53)
`#atlas/connective-cartilage` adds six original visual stations (hyaline, elastic, fibrocartilage, chondrogenesis, articular and epiphyseal growth plate), eight rationalized MCQs and an editable PlantUML map, with linked guided specimen resources. Human and comparative animal specimens are explicitly distinguished. The unit includes evidence-based clinical notes on articular surface matrix disruption and separates articular zonation from endochondral growth. A future bone unit will address architecture and remodeling independently.

## Bone architecture and remodeling (v0.54)
`#atlas/connective-bone` adds seven original architecture stations: osteonal cross and longitudinal sections, lacunar-canalicular network, trabecular organization, bone cell surfaces, woven bone and cortical remodeling. It includes eight new explained MCQs, linked light/EM evidence with species and preparations, and a genuine PlantUML mind map. Clinical interpretation separates quantity, turnover and mineralization; comparative examples are explicitly distinguished and no diagnosis follows from a schematic.

### v0.55 · Muscle tissue
`#atlas/muscle` compares skeletal, cardiac and smooth muscle in longitudinal and transverse planes, adds an intercalated-disc ultrastructure station, seven original illustrations and linked specimens, eight explained MCQs, four readings, and an editable PlantUML classification. Human cardiac renewal is distinguished from adequate tissue repair. 

### v0.56 · Nervous tissue
`#atlas/nervous` opens eight original identification diagrams for neurons, spinal cord, CNS glia, sensory and autonomic ganglia, peripheral nerve section planes and Schwann-cell ultrastructure. Ten explained MCQs, four readings, linked microscopy and PlantUML source. Human nerve degeneration evidence is distinguished from comparative specimen teaching. All four basic tissue families now have at least one working unit.

### v0.57 · Integument
`#atlas/integument` opens the first additional organ-system module: thick and thin skin, epidermal differentiation, the anagen bulb, sebaceous and eccrine glands, and Meissner/Pacinian corpuscles. Eight illustrated stations, ten explained questions, authentic linked specimens, and a downloadable PlantUML map with human filaggrin studies. Apocrine, nail and clinical dermatoses remain planned deepenings.

## v0.58 — stomach regional histology
`#atlas/digestive-stomach` adds eight original schematic identification stations with three ID points each: cardia, fundus/body, pylorus, gastric wall, both junctions, oxyntic gland cell distribution and a cautiously labelled corpus atrophy comparison. Ten explained MCQs, four reading/listening sections, linked source-hosted specimens (comparative monkey junction clearly identified), and an editable PlantUML map. Human tissue mapping informs the warning that antral glands can contain parietal and chief cells. The other digestive units remain planned.

## v0.59 — esophagus
`#atlas/digestive-esophagus` adds eight original sectional/outlining schematics, regional identification points, duct orientation, separate mucosal and submucosal gland compartments, muscle transition, plexus location and a cautiously labelled comparison of normal and intestinalized lining. Ten explained questions, four reading sections, editable PlantUML and genuine linked virtual specimens. Human specimen studies qualify the conventional three-thirds muscle rule and show uneven gland distribution. No pathological diagnosis is assigned from the illustrations.

## v0.60 — lips, palate and tongue
`#atlas/digestive-oral` adds ten original identification diagrams, including sectional lip anatomy, lining and masticatory mucosa, palate comparison, all four lingual papillae, taste bud, muscle organization and a clinical mucus-extravasation schematic. Twelve explained MCQs, four readings, real linked institutional specimens, local read-aloud and editable PlantUML. Human tissue studies clarify variable keratinization and taste-bud occurrence; comparative or species-unspecified slides are labelled appropriately. All three upper digestive units cross-link without duplication.

## v0.61 — small intestine
`#atlas/digestive-small-intestine` adds nine original stations covering duodenal Brunner glands, jejunal plicae, ileal lymphoid aggregates, three scales of surface amplification, crypt architecture, brush border, capillary/lacteal transport, M cells, and illustration of mucosal injury. Twelve explained MCQs, four readings, genuine editable PlantUML and source-linked light and electron microscopy. Human epithelial transcriptomics qualifies marker-based lineage identity; prospective biopsy evidence qualifies the interpretation of villous injury. No diagnosis from schematic morphology alone.

## v0.62 — colon, appendix, rectum and anal canal
`#atlas/digestive-large-intestine` adds nine original schematics with regional identification points, including crypt section planes, site-aware Paneth cell interpretation, colonic versus rectal muscle layers, appendix, anorectal epithelial zones and sphincters, chronic/active colitis and mural acute appendiceal inflammation. Twelve explained MCQs, four readings, editable PlantUML, linked institutional specimens and human tissue studies. Conservative clinical explanations distinguish normal variability, tissue sampling and histologic injury patterns from diagnosis.

## v0.63 — major salivary glands
`#atlas/digestive-salivary` opens the digestive accessory gland group with nine original ID stations, all three major glands, connected duct hierarchy, ion modification, myoepithelial investment, rat fixation-dependent demilune evidence, and clinical comparisons of obstruction and focal lymphocytic sialadenitis. Twelve explained MCQs, four readings, authentic linked light/EM specimens and an editable PlantUML diagram. Clinical illustrations are not diagnostic or calibrated biopsy fields. Human SEM and biopsy studies distinguish actual evidence from comparative animal findings.

## v0.64 — liver and gallbladder
`#atlas/digestive-liver` adds ten original ID stations: classical lobule, portal tract, portal lobule/acinus, hepatocyte polarity, opposing fluid routes, space of Disse, Kupffer/stellate cell contrast, fibrosis/nodular remodeling, gallbladder wall and Rokitansky–Aschoff sinuses. Twelve explained MCQs, four readings, real linked light/EM specimens, editable PlantUML and human spatial transcriptomic studies. Conceptual lobular boundaries are not claimed to be real human septa; clinical schematics do not diagnose disease.

### v0.65 — Pancreas
Ten original pancreatic identification stations, linked H&E/azan/special stain and EM evidence, four source-reviewed readings, twelve explained MCQs and an editable PlantUML map. Human islet heterogeneity, duct contribution to bicarbonate secretion and cautious chronic pancreatitis comparison are explicitly distinguished from schematic models.

### v0.66 — Conducting respiratory airways
Ten original identification stations covering epiglottis, laryngeal folds, trachea, respiratory epithelium and mucociliary clearance, intrapulmonary bronchus, bronchiole and club-cell phenotype, terminal/respiratory transition and clinical remodeling. Four source-reviewed readings, twelve explained MCQs, actual institutional LM/EM links and editable PlantUML.

### v0.67 — Respiratory parenchyma
Ten original alveolar and pleural teaching stations, including shared septa, type I/II pneumocytes, thin and thick diffusion pathways, lamellar bodies, airspace macrophages, pores, emphysematous change and fibrosis. Human LM/EM and research links, four readings, twelve explained MCQs, editable PlantUML and cross-linked conducting airway module.

### v0.68 — Vascular walls
The first cardiovascular unit compares the intima, media and adventitia, elastic and muscular arteries, arterioles, medium and large veins, venous valves, vasa vasorum, elastic stains and atherosclerotic plaque. Ten original diagrams, 12 explained questions, four reading sections, actual microscopy links and editable PlantUML. Classification uses wall architecture rather than lumen shape alone. Clinical models are schematic and not diagnostic.

### v0.69 — Microcirculation
Ten original visual stations on capillary networks, continuous and fenestrated capillaries, glomerular and hepatic barriers, pericytes, brain barrier, venular recruitment, HEVs and initial lymphatics. Twelve explained questions, four readings, source-hosted microscopy links and editable PlantUML; tissue-specific barrier exceptions are explicit.

### v0.70 — Cardiac histology
Ten original cardiac teaching stations, 12 explained questions, four reading sections, linked whole-slide specimens and editable PlantUML. The lesson distinguishes classical subendocardial Purkinje profiles from 2025 human MYL4-based evidence of deeper intramural networks and avoids rigid valve-avascularity and infarct-age assumptions.

### v0.71 — comparative vascular wall cutaway studio
Three original Blender-rendered teaching cutaways in the vascular unit compare elastic, muscular arterial and representative abdominal vena cava walls. Matched camera orientation, hollow lumina, exposed transverse and longitudinal cut surfaces, color legend and image descriptions make the differences visible. The illustrations normalize caliber and simplify layer numbers; they are not measured specimens. Rebuild via `blender -b -t 8 --python scripts/render-vascular-walls.py -- /output` and copy the three wall JPEGs to assets/3d. The script also saves an editable three-scene Blender file in the output directory. Specimen links and existing ID points accompany the models.

### v0.72 — blood-film interpretation: erythrocytes and granulocytes
The first blood/immune unit adds ten original blood-film and ultrastructure stations, twelve explained questions, four structured readings and a genuinely rendered PlantUML mindmap. Authentic institutional links include MH 033, EM 206/331/161 and selected American Society of Hematology morphology examples. Covers proper smear region, erythrocyte shape and size, reticulocytes, segmented and band neutrophils, molecular granule evidence, eosinophils and basophils; distinguishes morphology from an etiologic diagnosis. Clinical morphology is illustrated by original schematics, not copied slides. Remaining hematopoietic and lymphoid lessons are still planned.

### v0.73 — agranulocytes, platelets and hematopoiesis
Thirteen original stations compare resting and reactive lymphocytes, monocytes, platelet morphology and ultrastructure, counting artifacts, red marrow and aspirate/core distinction, erythroid maturation and niche, granulopoiesis, megakaryocyte/osteoclast morphology and proplatelet spatial relationships. Four readings, fourteen explained questions and an editable PlantUML map include authentic institutional specimen references and primary human studies. The classical lineage and island models are explicitly qualified by human spatial and single-cell evidence.

### v0.74 — lymph node architecture, flow and immunological compartments
Ten original stations and twelve explained MCQs distinguish capsule/cortex/paracortex/medulla, lymphatic and blood routes, endothelial niches, primary and secondary follicles, dynamic germinal-center states, B/T immunophenotype, cord/sinus organization, silver reticulin and reactive patterns. Four structured readings and editable PlantUML source accompany authentic Histology Guide H&E/azan/silver and WebPath immunostains/reactive specimens. Recent human single-cell and spatial evidence qualifies simplified classical models; reactive appearances are not diagnostic alone.

### v0.75 — spleen architecture and blood filtration
Eleven original histology/clinical stations, thirteen explained questions, four readings and editable PlantUML map cover human splenic architecture, white/red pulp, PALS and follicular interface, stave cells, sheathed capillaries, open circulation, erythrocyte deformability, pitting, organ comparison and infarction. Human serial-reconstruction and ex vivo evidence qualify simplified rodent-style diagrams; linked SEM specimens have unspecified species. Source-linked H&E, azan, silver and clinical examples accompany original schematics.

### v0.76 — thymic histology and central tolerance
Eleven original stations, thirteen explained questions, four readings and editable PlantUML cover thymic incomplete lobules, cortical thymocytes, epithelial reticulum, medullary Hassall corpuscles, selective vascular barrier, conventional αβ trajectories, positive selection and central tolerance, age-related involution and autoimmune-associated ectopic follicles. Human spatial cell atlases, ultrastructure and immunohistology qualify simplified models; selection, function and diagnosis cannot be assigned from morphology alone.

### v0.77 — Waldeyer ring and mucosa-associated lymphoid tissue
Ten distinct original stations, twelve explained questions, four readings and editable PlantUML connect tonsillar topography, palatine crypt architecture, adenoid epithelial variation, lingual and tubal relationships, ileal follicular domes, M-cell antigen sampling, secretory IgA and clinical differential. Human morphology studies are explicitly labeled where a dedicated virtual specimen is unavailable. Separate the epithelial antibody transport route from antigen sampling; distinguish recent human M-cell antigen-presentation evidence from universal claims. No clinical diagnosis from morphology alone.

### v0.78 — kidney cortex, medulla and microarchitecture
The urinary atlas opens with eleven original stations and thirteen explained questions, four readings and an editable PlantUML map. Original diagrams distinguish renal lobes and cortical lobules, columns and rays, pyramid stripes, short and long nephron loops, papillary outflow, vascular hierarchy, human inner-medullary bundle organization, fetal nephrogenic zone and regional chronic injury. Primary human spatial anatomy and immunohistochemistry qualify rodent-derived simplifications; renal specimen links include human H&E and azan and WebPath gross and microscopic fields.

### v0.79 — renal corpuscle, filtration barrier and juxtaglomerular apparatus
Twelve original diagrams, fourteen explained questions, four readings and editable PlantUML compare the two corpuscle poles, parietal lining, mesangium, layered capillary interface, endothelial fenestrae, alternating podocyte pedicels, GBM networks, JGA and local feedback, fetal process development, effacement and Alport-spectrum matrix changes. Real TEM and SEM specimens and human primary molecular/ultrastructural evidence are linked; no assumed specimen species, exact pore dimensions or diagnostic conclusions are implied.

### v0.80 — Nephron segment histology
Eleven original tubular identification diagrams, thirteen explained questions, human tissue marker evidence, four linked readings and editable PlantUML map. Principal/intercalated polarity, acute tubular injury and H&E/PAS/TEM comparison.

### v0.81 — Ureter, bladder and urethra
Thirteen illustrated identification stations, fifteen explained questions, linked human histological evidence, four readings and editable PlantUML. Urothelial distension, membrane plaques, ureterovesical junction, regional urethra, detrusor and clinical wall remodeling.

### v0.82 — Testicular histology
Fourteen original identification diagrams, sixteen explained questions, human studies of stage associations, Sertoli junctions and somatic niche, comparative development and morphology of spermatogenic impairment. First male reproductive unit.

### v0.83 — Male excurrent genital ducts
Fourteen original identification schematics, sixteen explained questions, human rete and epididymis microscopy, primary cilia and single-cell evidence, vas ampulla and ejaculatory duct, obstruction and CFTR-linked congenital absence.

### v0.84 — Male accessory glands and erectile tissue
Twelve original identification schematics and fourteen explained questions covering the folded seminal vesicle, prostatic zones and epithelial markers, corpora amylacea, bulbourethral glands, erectile columns and sinusoidal organization, and clinical morphology.

### v0.85 — Human ovarian follicle histology
Fourteen original diagrams, sixteen explained questions, six preantral stages using the NICHD-sponsored human morphology consensus, oocyte–granulosa interfaces, antral architecture, human steroidogenic localization, atresia and sampling bias. First female reproductive atlas unit.

### v0.86 — Ovulation, luteal and age-related ovarian histology
Twelve original diagrams and fourteen explained questions, including human corpus hemorrhagicum and corpus luteum, steroidogenic ultrastructure, vascular remodeling, functional versus structural luteolysis, corpus albicans, hCG rescue and functional cyst morphology.

### v0.87 — Portable public web build
The source now supports a self-contained, public-safe static staging directory for future mobile packaging. The host worker remains separate; the exported page explicitly disables live tutor requests and includes a verified asset manifest. No Android app or APK has been created. See MIGRATION.md.

### v0.88 — Uterine tube
Thirteen original identification schematics with human MH 171 H&E and human tissue research; 15 explained MCQs, four listening-ready readings and an editable PlantUML map. Includes regional organization, epithelial heterogeneity and cilia, prenatal morphogenesis, hydrosalpinx, implantation and STIC criteria.

### v0.89 — Uterus and cyclic endometrium
Fourteen original identification schematics and 16 explained MCQs, with human H&E, modern 3D basal gland reconstructions and clonal lineage evidence, vascular architecture, broad phase morphology and clinical comparisons. A new editable PlantUML map and human evidence distinguish histological phase recognition from unreliable exact day dating.

### v0.90 — Endometrial 3D sectioning lab
Three original Blender renders from one continuous hollow gland reconstruction: isolated network and actual functional/basal geometric section slabs. Based on human serial 3D studies (PMIDs 32476144, 33796844, 35177608), not calibrated specimen data. Four additional explained interpretation questions. Reproduce with scripts/render-endometrial-network.py.

### v0.91 · cervix and vagina
Twelve original teaching schematics, fifteen explained questions, authentic linked MH 172/173 specimens, human transformation-zone and reserve-cell evidence, mucus, stromal regional variation, vaginal glycogen and epithelial maturation, benign cysts and morphology-first clinical comparisons, and editable PlantUML.

### v0.92 · Placental histology
Thirteen original schematics and sixteen explained questions cover the villous tree and independent circulations, early and late villous structures, vasculosyncytial membrane, polarized GLUT1, Hofbauer cells, anchoring trophoblast, spiral artery remodeling, decidual interface, syncytial aggregates, Amsterdam-consensus malperfusion and abnormal placental attachment. Linked authentic MH 175 human microscopy and human evidence; editable PlantUML.

### v0.93 · Umbilical cord and fetal membranes
Twelve source-reviewed original identification diagrams and fifteen explained questions cover vessel architecture and arterial occlusion, Wharton’s jelly and regional cells, duct remnants and cysts, authentic cord and twin membrane microscopy, amniotic and chorionic layers, rupture-associated matrix remodeling, maternal and fetal inflammatory patterns. Includes editable PlantUML.

### v0.94 · Mammary gland histology
Thirteen original illustrated stations and sixteen explained questions cover human 3D TDLU branching, ductal and stromal compartments, luminal–myoepithelial bilayer, pregnancy and lactation, milk protein exocytosis and fat globule budding, ejection, involution, nipple anatomy and diagnostic morphology with documented immunostain pitfalls. Includes authentic linked human microscopy and editable PlantUML.

### v0.95 · Pituitary gland histology
Fourteen source-reviewed original stations and sixteen explained questions cover dual embryonic origins, pars distalis, staining and nuclear lineage markers, human progenitor evidence, pars intermedia and tuberalis, neurohypophysis, Herring bodies, portal circulation, reticulin patterns, WHO 2022 PitNET lineages and Rathke cleft cyst. Linked H&E, azan, vascular cast and human molecular evidence; editable PlantUML.

### v0.96 · Adrenal histology
Fourteen original identification diagrams and sixteen explained questions: capsule and three cortical zones, steroidogenic ultrastructure, human heterogeneous CYP11B2/CYP11B1 zonation, dual medullary blood supply, chromaffin secretion, central vein, fetal zone and postnatal involution, HISTALDO and WHO clinical comparisons. Actual source-linked light microscopy, human TEM and molecular evidence, editable PlantUML.

### v0.97 · Parathyroid histology
Thirteen original stations and sixteen explained questions extend the thyroid practical with stromal vs intracellular lipid, chief-cell peptide organelles, oxyphil mitochondria and human pathological cell studies, vascular interface, calcium sensing, pouch derivatives, neighboring thymus/thyroid, GCM2 and PTH immunostains, adenoma and multigland patterns, renal secondary hyperparathyroidism, reticulin and WHO 2022 diagnostic criteria. Linked genuine microscopy, human original research and editable PlantUML; no diagnostic inference from fat or parafibromin alone.

### v0.98 · Pineal histology
Thirteen original stations and sixteen explained questions on pinealocyte morphology, glia, mineral concretions, age variation, human circadian and vascular evidence, cysts and integrated diagnostic differential. Linked Indiana University human microscopy and primary human studies; editable PlantUML map.

### v0.99 · Retina and optic disc
Fourteen visual stations and sixteen explained questions on retinal lamination, RPE, retinocircuitry, foveal maturation, optic disc, capillary architecture, OCT, drusen and processing separation. Original diagrams, editable PlantUML and linked Histology Guide specimens with primary human evidence.

## v1.0 · anterior eye and ocular surface
Fourteen new original identification diagrams and sixteen explained questions address corneal layers, limbus, conjunctiva, sclera, iris, conventional aqueous outflow, keratoconus and Fuchs dystrophy. Human primary histology and microscopy are linked in the module; the 50th teaching unit is independently selectable.

## v1.0.1 · lens and ciliary body
Fourteen new original identification stations, sixteen explained questions, genuine human studies and an editable map extend the special senses atlas to lens differentiation, ciliary epithelium, zonules and cataract correlations.

### v1.0.2 — Cochlea and auditory histology
Fourteen original identification stations and sixteen explained MCQs cover cochlear turns, scalae, Reissner and basilar membranes, organ of Corti, inner/outer hair cells, supporting cells, stereocilia, tectorial membrane, stria vascularis, spiral ganglion, degeneration and hydrops. Linked Histology Guide and human microscopy research; editable PlantUML map, read-aloud reading and independent progress. Schematics are conceptual and not diagnostic.

### v1.0.3 — Vestibular sensory histology
Fourteen original identification stations, sixteen explained MCQs, a source-linked reading module, and an editable PlantUML map covering the vestibular labyrinth, crista and cupula, maculae, striola, otoconia, type I/II hair cells, kinocilium, support cells, dark cells, neural pathways and BPPV. Human microscopy and institution-hosted slides complement original schematic teaching.

### v1.0.4 — Olfactory sensory neuroepithelium
Fourteen original identification stations, sixteen explained MCQs, editable PlantUML and read-aloud-compatible text for regional mucosa, nuclear zones, olfactory neurons, sensory cilia, sustentacular and basal populations, Bowman glands, nerve fascicles, ensheathing glia, bulb input, respiratory comparison, aging and inflammatory pathology. Linked Yale MedCell, Histology Guide respiratory comparator and human biopsy/single-cell evidence; sampling and clinical interpretation limits explicit.

### v1.0.5 — Gustatory sensory histology
Fourteen original stations and sixteen explained MCQs cover papillary distribution, fungiform, vallate, foliate and filiform identification, taste bud and pore microanatomy, Type I–III cells, epithelial renewal, von Ebner gland drainage, VII/IX/X afferents and radiotherapy-related dysgeusia. Human histology and marker evidence, model-specific channel signaling, authentic linked specimens, editable PlantUML and read-aloud-compatible readings.

### v1.0.6 — External and middle ear
Fourteen original stations and sixteen explained MCQs address auricular cartilage, regional external canal skin, ceruminous and sebaceous glands, pars tensa/flaccida, epithelial migration, ossicular interfaces, middle-ear and mastoid mucosa, pharyngotympanic tube, effusion, cholesteatoma and otosclerosis. Human primary microscopy and University of Minnesota temporal bone pathology are linked; bovine elastic cartilage is explicitly identified as a comparison specimen. Genuine editable PlantUML and independent study progress.

### v1.0.7 — Mature tooth and periodontium
Fourteen original stations and sixteen explained MCQs cover crown/root architecture, ground vs decalcification, rods and incremental markings, DEJ, tubular dentin, predentin/odontoblasts, pulp zones and apex, cementum, PDL, junctional epithelium, secondary/tertiary dentin and carious repair. Linked VCU Digital Histology and Leeds microscopy plus human tissue evidence, editable PlantUML and local progress. Dental development is reserved for a separate unit.

### v1.0.8 — Odontogenesis
Fourteen original developmental stations and sixteen explained MCQs cover dental lamina, bud/cap/bell, epithelial layers, reciprocal differentiation, matrix apposition, Tomes processes, HERS, cementogenesis, furcation, eruption, primary root resorption and enamel defects. Institution-linked sections, human evidence and editable PlantUML; distinct from mature dental histology.

### v1.0.9 — Cerebellar cytoarchitecture
Fourteen original stations and sixteen explained MCQs cover folia, cortical layers, Purkinje dendrites and human variation, interneurons, granule fibers, glomeruli, climbing and mossy inputs, Bergmann glia, deep nuclei, fetal histogenesis, stains and pathology. Comparative specimens and primary human evidence are explicitly separated. Editable PlantUML and independent study progress.

### v1.0.10 — Cerebral neocortex
Fourteen original stations, sixteen explained MCQs and editable PlantUML cover radial sections, six-layer cytoarchitecture, neurons and neuropil, motor and visual cortex, myelin, human fetal outer SVZ, ILAE cortical dysplasia concepts and laminar injury. Human pathology and comparative rat teaching slides distinguished.

### v1.0.11 — Hippocampus and dentate gyrus

Fourteen original histology stations with human microscopic evidence, sixteen explained questions and editable PlantUML map. Human CA fields, dentate strata, axonal pathways, neurogenesis uncertainty and ILAE hippocampal sclerosis.

### v1.0.12 — Spinal cord

Fourteen original stations, sixteen explained questions and editable PlantUML map: segmental histology, Rexed laminae, sensory and motor nuclei, root entry, adult central canal variation, human developmental biology and neuropathology.

### v1.0.13 — Meninges and CNS interfaces

Fourteen original stations, sixteen explained MCQs and a PlantUML map covering leptomeninges, dural cleavage, choroid plexus, ventricular ependyma, CSF drainage, differential barrier structure and clinically relevant pathology.

### v1.0.14 — Brainstem microarchitecture

Fourteen original stations, sixteen explained questions and editable PlantUML. Human Nissl, myelin and immunohistochemical atlas data, selected cranial nuclei and fiber systems, pigment-related pathology and fetal development.

### v1.0.15 — Peripheral nerve specialization
14 original identification stations, 16 explained MCQs, human nerve and endplate microscopy, nerve barrier microanatomy, Remak bundles, repair and biopsy correlations; editable PlantUML.

### v1.0.16 — Basal ganglia and thalamus
14 original identification stations, 16 explained questions, human Golgi, Nissl, AChE and immunohistochemical studies, marker-based compartments, LGN lamination and Huntington disease comparison. Editable PlantUML.

### v1.0.17 — Hair follicles and nail unit
14 original identification stations; 16 explained MCQs; scalp slides, human hair-cycle and keratin studies, clinical biopsy distinctions, nail matrix, bed and barrier histology. Editable PlantUML.

### v1.0.18 — Synovial joints and entheses
14 original stations, 16 explained MCQs, human synovial markers, meniscus vascularity, osteochondral junction, attachments, bursae and OA/RA/PRG4 correlations. Editable PlantUML.

### v1.0.19 — Specialized vocal fold histology
14 original stations, 16 explained MCQs; human epithelial anchorage, layered ECM, maculae flavae, microvascular and developmental microscopy, benign lesions. Editable PlantUML.

### v1.0.20 — Atlas-wide mixed practice
Interleaved study and exam sessions from the existing 1,018 explained questions; scope by organ system, 10–50 questions, shuffled options, session-tab resume, per-system performance and missed-only retry. Atlas home now reports actual teaching units and links into mixed practice. Previous progress records are unchanged.

### v1.0.21 — Intervertebral disc and endplates
Fourteen original histology stations and sixteen explained questions covering annular lamellae, nucleus matrix, developmental phenotype, endplate diffusion and degeneration. Human tissue references and editable PlantUML.

### v1.0.22 — Atlas visual listening tours
Continuous local-only TTS tours across every general atlas module, with active anatomical diagram, station navigation, playback speed and pause/resume, visible identification points and source-linked downloadable unit transcripts. No new questions or duplicated teaching content. Thyroid listening studio retained.

### v1.0.23 — Nasal respiratory mucosa and sinuses
Fourteen source-linked stations and sixteen explained questions on turbinate, septal swell body, sinus epithelium, vascular/glandular architecture, rare epithelial populations, inflammatory polyps and nasal ciliary ultrastructure. Includes visual listening tours and editable PlantUML.

### v1.0.24 — Cutaneous secretory gland microarchitecture
Fourteen new diagrams and sixteen explained questions: eccrine coil and acrosyringium, clear/dark cell ultrastructure, myoepithelial support, duct transport, axillary apocrine outlets and antigen profiles, sebocyte differentiation, follicular pathology in hidradenitis, and disputed apoeccrine identity. Includes human source links, visual listening and editable PlantUML.

### v1.0.25 — Visual Spotter
Practical-style identification from a curated set of existing original diagrams, with label text, titles and original accessibility labels removed before answering. Choose system group, mixed sessions and study/exam modes. Study feedback includes the labelled original, identification points, caveats and linked real specimens. Retry missed and blank stations; previous module progress stays intact. Schematic recognition is not a substitute for identifying authentic slides.

### v1.0.26 — Human pancreatic islet microenvironment
Fourteen original advanced visual stations and sixteen explained MCQs on endocrine plate organization, regional PP cells, fetal clusters, immunoelectron microscopy, beta-cell polarity and multiple vascular contacts, double basement membranes, neurovascular and paracrine signaling, insulitis, amyloid and vascular remodeling. Primary human tissue studies, editable PlantUML and visual listening included.

### v1.0.27 — Comparative Histology Lab
Compare any pair of 845 original illustrated stations with independent organ/station selectors and twenty curated practical differentials, including stomach regions, glands, urinary vs male genital tract and ovarian follicle stages. Swap panels, collapse ID notes, retain a deep link and download a two-station source-linked worksheet. Images are schematic rather than scale-matched micrographs.

### v1.0.28 — Tendon and myotendinous junction
Fourteen original human-evidence-informed visual stations, 16 explained MCQs, editable PlantUML map and linked human ultrastructural studies. Fascicular hierarchy, sheaths, molecular states, muscle–tendon interdigitation and clinical interfaces.

### v1.0.29 — Atlas learning dashboard
A browser-local coverage dashboard for all general atlas units: system progress, unit filters, latest and best quiz scores, actionable next-station suggestions, CSV revision report and link to portable JSON backup. Existing progress data is unchanged. No score prediction or claims of mastery.

### v1.0.30 — Lymphatic vessels and valves
Fourteen original diagrams and 16 explained questions, editable PlantUML and source-linked human dermal 3D imaging, precollector and collector ultrastructure, valve phenotypes and lymphedema wall changes. Distinguishes human-specific observations from animal-derived mechanisms.

### v1.0.31 — Original Blender lymphatic valve teaching cutaways
Three matched rendered views and a silent illustrative valve cycle, with editable Blender source generation and reopen validation. The capillary matrix attachment and two opposite valve configurations are illustrative rather than measured.

### v1.0.32 — Editable Blender source recovery
Regenerated six earlier anatomy masters (13 scenes) from their original builders, reopened and validated each with Blender 4.3.2. The existing lymphatic master and all published renders remain unchanged. See [recovery instructions](masters/README-recovered.md) and the [verification report](masters/recovery-report.json). All seven masters are required in source backups, never in the runtime or static web export; the original builders remain reproducible.

### v1.0.33 — Human hepatic sinusoidal microenvironment
Fourteen advanced stations and sixteen explained questions on human fixation-sensitive ultrastructure, zonated endothelial and hepatocyte signatures, macrophage and stellate heterogeneity, caveolin-linked remodeling and the fibrotic multicellular niche. Includes original diagrams, visual listening, and editable PlantUML; no quantitative or diagnostic inference from schematic anatomy.

### v1.0.34 — Expanded visual spotter practical
Doubles the curated blind schematic bank from 56 to 112 distinct stations in 28 focused groups. Adds gastric architecture, tongue papillae, renal regions and nephron/filtration interfaces, leukocytes, lymphoid details, male ducts and accessory organs, ovarian cycle, uterine tube and endometrium, cervix/vagina and musculoskeletal interfaces. All 56 new de-labelled views visually reviewed. Adds 60-station and all-eligible options, preserves legacy session IDs and order, and keeps authentic source links and labelled feedback available after answering. This is schematic-recognition practice, not a substitute for histological microscopy.

### v1.0.35 — Genuine gastric H&E practical
Two CC BY 3.0 human gastric mucosal panels (Carrasco & Corvalan 2013, Fig 1) with randomized blind ordering, independent digital zoom, six observations scored after submission, source-linked feedback and sketch prompt. Link from atlas, gastric module, comparison and visual spotter. Original PNGs preserved in source handoff; runtime uses neutral-name JPEGs without cropping. See [microscopy provenance](microscopy-sources/README.md).

### v1.0.36 — Human cutaneous sensory microanatomy
14 original visual stations and 16 explained questions on human Merkel and Meissner interfaces, Pacinian molecular compartments, sparse Ruffini profiles, developmental detection of PIEZO2, synaptophysin, ageing and human genetic evidence. Source-linked visual listening and editable PlantUML mind map. Marker localization is not equivalent to tested function.

### v1.0.37 — Real small-intestine microscopy comparison
The authentic practical now includes gastric and small intestinal routes. Two additional individually licensed real fields: Jpogi human duodenal Brunner-gland section (public domain, stain not documented) and CoRus13 terminal ileal H&E biopsy (CC BY-SA 4.0). Six-mark blind scoring emphasizes visible features and biopsy sampling limitations, independent zoom and guided sketching. Source originals archived with both release packages; derivative image license preserved.

### v1.0.38 — Printable atlas workbook
Build a customized blind paper-based practical using the 112 previously reviewed unlabelled diagrams, or choose guided sketching from all 901 atlas diagrams and 76 general modules. Generates up to 12 unique station pages with matching form code, clear drawing space, printable student and key previews, and separately downloadable self-contained HTML documents. Answer key includes source-linked rubric and interpretation traps. No private textbook material enters workbooks; no study record mutation. Open saved HTML offline and print or save as PDF using browser print.

### v1.0.39 — Human spatial marrow microenvironment
14 new original diagrams and 16 explained MCQs: tissue preparation, stromal/mural endothelial phenotypes, human peri-adipocytic HSPCs and arterio-endosteal myelopoiesis, 2026 human 3D clearing and age-related CAR proximity, IL15 human expression versus animal functional evidence, and AML-associated blast/MSC neighborhoods. Human primary literature links, visual listening, and editable PlantUML. This is an explanatory atlas, not reconstructed patient tissue or a diagnostic tool.

### v1.0.40 — Original 3D sensory corpuscle cutaways
Three new Blender-rendered sectional views: longitudinal Pacinian corpuscle, transverse annular slab, and Meissner corpuscle with a winding afferent and stacked terminal glia. Each has an accessible description and corresponding atlas identification station. Human immunohistochemistry supports the CD34 intermediate region and GLUT1/EMA outer core (PMID 28163202) and the Meissner lamellar and capsule phenotypes (PMIDs 38109982, 31867731). Model colors, shape and dimensions are schematic, not measured tissue or a simulation. Includes editable three-scene master, builder, source notes and reopen QA in the release archives.

### v1.0.41 — Human dental pulp and periodontal microenvironments
Fourteen newly illustrated stations and sixteen explained questions on human dental cell states, NOTCH3 perivascular identity, odontoblast molecular annotation, Raschkow ultrastructure and Schwann ageing, pulp immune surveillance and localized caries response, regional cellularity, periodontal collagen domains, apical neural endings, JDP2-associated fibroblast ECM programs, clonal potential and the 2026 human pressure-responsive CTHRC1/TRPA1 state. The human orthodontic observations, separate periodontitis datasets, culture assays and mouse intervention evidence are distinguished. Source-linked listening and editable PlantUML included; models and diagrams are not diagnostic.

### v1.0.42 — Spaced visual recall
Atlas → Spaced visual recall (`#atlas/recall`) uses the 112 previously curated schematic spotters across 28 groups as open-ended identification cards, without answer choices. Reveal the labelled diagram, three or more identification points, trap and linked authentic microscopy source. Due-first sessions with optional new cards, 4/8/12/20-card limits. Again = 10 minutes, Hard = 1 day, Good = 2 days initially then doubles up to 30 days. Ratings are self-assessed, not scored or validated mastery estimates. Separate browser-local record; leaving a session preserves graded cards. JSON export/validated merge retains latest ratings per card, does not delete other records or alter unit scores. Works offline with original schematics; linked external specimen viewers need connectivity.

### v1.0.43 — Authentic human colon and appendix practical
A third randomized real microscopy comparison, with two explicitly human photographs: normal colonic crypts in transverse/tangential section (Taraali4, CC BY 4.0), and appendiceal mucosa/deeper wall with organized lymphoid tissue (Jatheesh mohan, CC BY-SA 3.0). Three questions per specimen, six marks, independent digital zoom, blind answers and a source-linked review/sketch task. Source stain/objective unspecified and appendix clinical status not documented; the fields are not scale-matched or diagnostic. Original JPEGs are unchanged and checksum-verified; display derivatives retain licenses. Available through Atlas → Real microscopy practical → Colon & appendix, or the large intestine teaching unit.

## v1.0.44 · Universal study search
The original global search indexed atlas unit and identification stations, but most specialized search categories were restricted to the thyroid studio. Search now also indexes all general unit readings, PlantUML classifications, visual listening stations, MCQ stems (never options or rationales), cited sources, original Blender cutaways and the three human micrograph practicals. Scope can be restricted to general histology or the original thyroid studio. Direct links select the exact station/reading/diagram or single question; standalone question practice does not affect whole-unit scores. All search stays local, and no private image bytes or user records enter the search index.

## v1.0.45 · Human testicular somatic and germline niches
Fourteen original schematic stations and sixteen explained MCQs extend the core testis unit, with editable PlantUML, visual listening and source-linked reading. Human developmental, spatial and biopsy data are distinguished from computational trajectories and cultured/animal functional studies. Topics include fetal and pubertal cell states, human spatial spermatogenesis, claudin-11 localization, peritubular contractile and ECM changes, immune neighborhoods, reproductive lifespan and the 2026 human androgen-deprivation atlas (PMID 42660954). Schematics are not quantitative or diagnostic.
