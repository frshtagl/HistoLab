# HistoLab sensory corpuscles
Original model, freely editable; generated in Blender 4.3.2 using native meshes and curves. Three distinct teaching scenes: longitudinal Pacinian cutaway, transverse Pacinian slab, and Meissner corpuscle. Named geometry and orthographic cameras are individually selectable. No dependencies on external images.

Run from repository root:
```sh
blender -b -t 8 --python scripts/render-sensory-corpuscles.py -- /tmp/sensory
blender -b /tmp/sensory/HistoLab-sensory-corpuscles.blend --python scripts/validate-sensory-corpuscles.py
```

Human reference studies:
- [CD34 intermediate layer in human digital Pacinian corpuscles](https://pubmed.ncbi.nlm.nih.gov/28163202/): neural inner core vs outer non-neural core, GLUT1/EMA-associated outer lamellae.
- [Human digital Meissner axonal PIEZO and glial markers](https://pubmed.ncbi.nlm.nih.gov/38109982/): variable lobulation, S100-positive lamellar cells, axonal markers and heterogeneous PIEZO detection.
- [Human Meissner capsule](https://pubmed.ncbi.nlm.nih.gov/31867731/): partial or complete CD34-positive capsule; not a perineurial GLUT1-positive sheath.

Normalized schematic geometry; the outer structures have true closed sectional surfaces. Colors represent regions, not literal stains. Layer numbers, thicknesses, clefts, cell sizes and axonal shape are illustrative and not to a shared biological scale. The central neural region is simplified. No inference about stiffness, fluid pressure, mechanical filtering or actual firing is implied. Static sectional views, not an animation.
