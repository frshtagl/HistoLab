"""Run in Blender after opening one recovered .blend. Emits a machine-readable report."""
import bpy, json, os, hashlib
p=bpy.data.filepath
assert os.path.isfile(p)
scenes=[]
for s in bpy.data.scenes:
    assert s.camera and s.camera.name in s.objects, s.name
    meshes=[o for o in s.objects if o.type=='MESH' and len(o.data.polygons)]
    assert meshes, s.name
    scenes.append(dict(scene=s.name,objects=len(s.objects),meshes=len(meshes),
                       vertices=sum(len(o.data.vertices) for o in meshes),camera=s.camera.name,
                       animated_objects=sum(bool(o.animation_data and o.animation_data.action) for o in s.objects)))
    for f in {s.frame_start,s.frame_end,(s.frame_start+s.frame_end)//2}:
        s.frame_set(f)
assert not bpy.data.libraries, 'external linked library'
assert not [i.name for i in bpy.data.images if i.source=='FILE' and not i.packed_file], 'external image'
print("HISTOLAB_MASTER_REPORT "+json.dumps(dict(file=os.path.basename(p),bytes=os.path.getsize(p),sha256=hashlib.file_digest(open(p,'rb'),'sha256').hexdigest(),blender=bpy.app.version_string,scenes=scenes)))
