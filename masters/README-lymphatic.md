# HistoLab lymphatic vessel and valve cutaways
Original editable teaching model, Blender 4.3.2 verified. This is not a measured reconstruction or clinical dataset.

## Two scenes
1. Initial lymphatic: a cutaway thin endothelial shell, blind tip, nuclear profiles and deliberately enlarged matrix filaments.
2. Collecting vessel: annular endothelial, muscle and connective-tissue layers, with two pairs of independently editable leaflets. Their free edges move via shape keys. The teaching wedge omits wall tissue but retains the leaflets for inspection.

Frame 1 shows the inlet apposed and outlet open; frame 72 reverses the state. Frame 144 returns to the opening configuration. This animation illustrates valve movement, not pressure-dependent physiological dynamics or a validated flow simulation. The muscle coat is static. Matrix scales, leaflet geometry and opening gaps are diagrammatic.

## Rebuild
```sh
blender -b -t 8 --python scripts/render-lymphatic-valves.py -- /absolute/output
blender -b /absolute/output/HistoLab-lymphatic-cutaways.blend -t 8 --python scripts/validate-lymphatic-valves.py -- --motion
ffmpeg -framerate 12 -i /absolute/output/motion-frames-12/%03d.png -vf "fps=24,format=yuv420p" -c:v libx264 -crf 25 -movflags +faststart -an /absolute/output/lymphatic-valve-motion.mp4
```

## Validation
The saved master was reopened in a separate Blender 4.3.2 process. Two scenes were found with 83 and 107 objects respectively, both had cameras; four editable leaflet shape keys evaluated to the expected opposite states at frames 1 and 72, then returned to the initial state at frame 144. The geometry test checked finite mesh coordinates, nonempty polygons and material assignment. No external image dependencies were reported. Rendered 800×680 images were visually inspected. Motion footage is silent and educational, not a real-time fluid simulation.

## Sources and scope
- Human dermal and subcutaneous lymphatics: https://pubmed.ncbi.nlm.nih.gov/41186588/
- Initial lymphatic anchoring adhesion: https://pubmed.ncbi.nlm.nih.gov/11191655/
- Human collector contractility: https://pubmed.ncbi.nlm.nih.gov/29631375/
- Human lymphovenous valve morphology: https://pmc.ncbi.nlm.nih.gov/articles/PMC7219621/
The valve artwork generalizes leaflet structure for teaching; it does not assert identical shape or valve occurrence at every human lymphovenous or collecting junction.
