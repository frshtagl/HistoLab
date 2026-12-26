import bpy, sys, json, os, math
from mathutils import Vector
s1=bpy.data.scenes['01 | Initial lymphatic – blind end and matrix anchors']
s2=bpy.data.scenes['02 | Collecting vessel – two valve states']
assert len(bpy.data.scenes)==2
assert all(s.camera for s in (s1,s2))
leaves=[ob for ob in s2.objects if ob.name.startswith('Valve ')]
assert len(leaves)==4
results={}
for frame in (1,72,144):
 s2.frame_set(frame)
 results[frame]=[{'name':ob.name,'value':ob.data.shape_keys.key_blocks[1].value} for ob in leaves]
assert sorted(x['value'] for x in results[1])==[0,0,1,1]
assert [x['value'] for x in results[1]]==[x['value'] for x in results[144]]
assert all(a['value']!=b['value'] for a,b in zip(results[1],results[72]))
for s in (s1,s2):
 for ob in s.objects:
  if ob.type=='MESH':
   assert ob.data.materials and all(math.isfinite(v) for x in ob.data.vertices for v in x.co)
   assert len(ob.data.polygons)>0
print('REOPEN_QA',json.dumps({'version':bpy.app.version_string,'scenes':[(s.name,len(s.objects)) for s in (s1,s2)],'valve_states':results,'external_images':[i.filepath for i in bpy.data.images if i.source=='FILE' and not i.packed_file]}),flush=True)
if '--motion' in sys.argv:
 bpy.context.window.scene=s2
 s2.render.resolution_x=560;s2.render.resolution_y=476
 s2.cycles.samples=24;s2.render.image_settings.file_format='PNG'
 path=os.path.dirname(bpy.data.filepath)
 os.makedirs(os.path.join(path,'motion-frames-12'),exist_ok=True)
 for i,frame in enumerate(range(1,145,2)):
  s2.frame_set(frame);s2.render.filepath=os.path.join(path,'motion-frames-12','%03d.png'%i)
  if not os.path.exists(s2.render.filepath):bpy.ops.render.render(write_still=True)
