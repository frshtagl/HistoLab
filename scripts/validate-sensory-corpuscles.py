"""Run after reopening the saved .blend; no external dependencies."""
import bpy, bmesh, json, math
assert len(bpy.data.scenes)==3
summary=[]
for s in sorted(bpy.data.scenes,key=lambda s:s.name):
 assert s.camera and s.camera.data.type=='ORTHO'
 shells=[];objects=[]
 for o in s.objects:
  if o.type not in ('MESH','CURVE'):continue
  assert o.data.materials and all(m for m in o.data.materials)
  assert not o.name.startswith(('Cube','Sphere','Cylinder'))
  objects.append(o.name)
  if o.type=='MESH':
   assert len(o.data.polygons)>0 and all(math.isfinite(v) for p in o.data.vertices for v in p.co)
   bm=bmesh.new();bm.from_mesh(o.data)
   assert all(e.is_manifold for e in bm.edges),o.name
   assert bm.calc_volume(signed=True)>0,o.name
   bm.free()
   if 'outer core lamella' in o.name:shells.append(o)
 if s.name.startswith(('01','02')):
  assert len(shells)==10 and any('intermediate layer' in n for n in objects) and any('central' in n for n in objects)
 if s.name.startswith('03'):
  assert sum('glial lamellar process' in n for n in objects)==12 and any('winding sensory axon' in n for n in objects)
 summary.append({'scene':s.name,'anatomical_objects':len(objects),'outer_core_shells':len(shells),'camera':s.camera.name})
assert not [i for i in bpy.data.images if i.source=='FILE' and not i.packed_file]
print('SENSORY_REOPEN_QA '+json.dumps({'blender':bpy.app.version_string,'scenes':summary,'mesh_manifold':True,'positive_volume':True,'external_images':0}))
