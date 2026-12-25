# HistoLab migration and handoff

The public-safe edition and private textbook edition are separate source packages. The latter is intended only for the authorized owner; do not place its images in a public repository or publish them through GitHub Pages. A private repository alone does not necessarily make a GitHub Pages site private. No patient records or AI API key are included.

## Reproduce locally

- Install Node.js 22+; Linux `zip` and `unzip` are needed only for packaging.
- Extract the appropriate edition archive, enter its root, and run:

```sh
node scripts/verify-release.mjs
npm run build
npm test
npm start
```

The default server binds to 127.0.0.1:8787. Optional Gemini requires the owner's own server-side key. Never commit a real `.env`, API key or authorization token. The external Histology Guide and Sketchfab experiences remain links/opt-in embeds rather than copied assets; online access is needed for them.

## Release export

Run in the corresponding source checkout, not a combined tree:

```sh
node scripts/export-release.mjs public /tmp/HistoLab-public.zip
# Only from the separately maintained owner-only source checkout:
node scripts/export-release.mjs private /tmp/HistoLab-private.zip
```

The script requires an explicit edition. A public export from a private checkout stops rather than redacting and accidentally leaking assets. A private export stops if its map is empty or its image directory does not exactly match the map. The archive provides the complete runtime inventory, source scripts, reproducible diagrams, original Blender render assets, listening transcripts, tests, and the mapped textbook images only for the private edition. It excludes Git history, generated build output, source repository credentials, local environment secrets, host-specific configuration, unlicensed external scans and models, and full textbook chapters. Each included file has a SHA-256 record in RELEASE-MANIFEST.json. Keep the original supplied chapter PDFs in your own authorized storage.

## Push to GitHub

### Public edition

The existing public repository is frshtagl/HistoLab. Review the extracted source and its manifest; do not replace a live repository without first checking its latest HEAD. For a new repository with an empty main branch:

```sh
git init -b main
git add .
git commit -m "Import verified HistoLab source"
git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-PUBLIC-REPO.git
git push -u origin main
```

For the existing repository, clone it first, compare the incoming files, copy only intended source updates, test, then commit and fast-forward push. Do not force-push. GitHub Pages may serve the public edition from main/root; the public static tutor remains offline.

### Private edition

Create a **new private** repository in your own GitHub account. Do not upload to the existing public HistoLab repo. Confirm visibility in GitHub Settings or via your locally authenticated GitHub CLI:

```sh
gh repo view YOUR-ACCOUNT/YOUR-PRIVATE-REPO --json visibility --jq .visibility
# Must output PRIVATE. If it does not, STOP.
```

Only after you verify this, initialize and push from the extracted private source folder to that exact repository. Keep GitHub Pages **disabled** and deploy only to a genuinely access-controlled server. A private HistoLab archive has no .nojekyll file and no host-specific deployment credentials. Even if a repository is private, public hosting can expose images; the owner must verify the signed-out access gate on the deployed site. If you cannot confirm privacy, keep the archive and run it locally instead.

## Before final handover

- Compare RELEASE-MANIFEST.json against the zip contents and verify every SHA-256 checksum.
- Extract both editions into fresh directories, run the build and all tests, and verify the public private-figure map is empty.
- Verify the private image count and gate only on authenticated hosting; preserve private access when deploying.
- Review the connected AI configuration separately. Load only environment variables on an authorized server.
- Retain a dated backup before replacing any working Git history.

## Standalone public web staging (preparation for a future Android wrapper)

From a clean **public-safe** source checkout (or a freshly verified public source ZIP):

```sh
npm run export:static
npm run verify:static
# Output: dist/android-web/ (root index.html, relative modules, figures and diagrams)
```

Choose a new output location with `npm run export:static -- /path/to/new-directory` and verify it with `npm run verify:static -- /path/to/new-directory`. The exporter refuses a private figure mapping or private asset directory with contents and does not overwrite a prior export. STATIC-MANIFEST.json records version, source-asset fingerprint and individual SHA-256 checksums. The static page explicitly enables offline tutor mode and prevents fetch connections; linked virtual specimens and user-initiated Sketchfab embeds still require internet. There is no key or server code in the bundle. Do not open it using a file URL; serve it over a local HTTP origin or later bundle it in a local WebView. The normal `npm run build` still creates the distinct hosted worker.

When the user chooses to create the Android project, a wrapper can consume this static output, without waiting for GitHub Pages. This is not an APK or a completed Android compatibility test. Verify cold offline launch, quiz/navigation, progress persistence and JSON backup transfer on an Android device. TTS depends on support for installed voices; the transcript fallback remains available. Web and app origins do not share progress automatically.

Editable Blender masters are deliberately not shipped as APK runtime data. The source ZIP contains original renders and reproducible render scripts; for the final owner handoff, ship an independently verified editable .blend asset archive or regenerate the masters from the corresponding scripts and record the Blender version.
