# Editable source recovery, HistoLab 1.0.32

Six legacy masters were regenerated from the original version-controlled builders using Blender 4.3.2. Existing teaching images and videos were left untouched. These are newly generated editable models, not byte-identical copies of the historical Blender files. The master for lymphatic valves already exists independently.

| Master | Scenes | Teaching model |
|---|---:|---|
| thyroid-follicle.blend | 1 | Follicular epithelial wall, colloid, capillaries and animated camera |
| parathyroid.blend | 1 | Glandular cutaway |
| folliculogenesis.blend | 3 | Pre-colloid, conceptual cleft and nascent follicle |
| tg-secretory-pathway.blend | 2 | Normal secretion and illustrative ER retention |
| vascular-wall-cutaways.blend | 3 | Elastic artery, muscular artery and large vein |
| endometrial-gland-network.blend | 3 | Gland network, actual functional and basal planar cuts |

All six reopened in fresh Blender processes; the validation report records scene counts, geometry, cameras, animation, hashes and external dependencies. These remain schematic teaching models, not scanned specimens.

Recreate without rendering or modifying existing JPG/MP4 assets:

```sh
python scripts/recover-blender-masters.py ./recovered-masters
```

Choose a new directory; the tool refuses to overwrite existing masters. Copy the newly recovered .blend files into masters/ only if absent. Source archives require all seven editable binaries; the public runtime and static web export exclude Blender sources. The recorded hashes describe the recovered checkpoint, not a promise of byte-for-byte reproducibility across Blender versions/processes. A second fresh run of the recovery tool also passed all six reopen checks; the endometrial Boolean section differed by one vertex, so the saved checkpoint is the authoritative binary.
