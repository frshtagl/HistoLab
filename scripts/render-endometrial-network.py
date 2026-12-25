"""Original schematic reconstruction of human endometrial gland connectivity.
Based on human serial-section and cleared-tissue findings, PMID 32476144,
33796844 and 35177608. Not a measured specimen, fixed gland count, or quantitative scale.
Run: blender -b -t 8 --python scripts/render-endometrial-network.py -- OUTPUT
Three views use the same hollow, watertight network; thin intersected slices
are geometric sections. Colors distinguish representative basalis/functionalis.
Blender 3.6+ (saved file uses installed Blender version).
"""
import bpy,sys,os,math,bmesh,random
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from math import pi,sin,cos
out=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else '/tmp/endometrial-network'
os.makedirs(out,exist_ok=True)
random.seed(973)
def mat(name,c,rough=.55):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=rough
 return m
bas=mat('Basal gland epithelium | plum',(.29,.035,.20),.37)
func=mat('Functional gland epithelium | rose',(.70,.17,.31),.40)
lumen=mat('Luminal epithelial edge | soft peach',(.93,.62,.50),.48)
stroma=mat('Functional stroma | pale ivory rose',(.85,.68,.64))
basst=mat('Basal stroma | dusty violet',(.62,.53,.65))
muscle=mat('Myometrial muscle | muted rose',(.57,.25,.25))
fiber=mat('Longitudinal myometrial fiber | warm pink',(.75,.40,.39))
plane=mat('Section substrate | ivory',(.86,.76,.66))
mark=mat('Leader and section frames | dark slate',(.055,.085,.12))
white=mat('Studio background',(.82,.86,.88))
nuc=mat('Representative epithelial nuclei | dark aubergine',(.19,.053,.12),.5)
def activate(o):
 bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
def mesh_curve(name,pts,rad,material=None):
 c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.resolution_u=16;c.bevel_depth=rad;c.bevel_resolution=4;c.use_fill_caps=True
 sp=c.splines.new('BEZIER');sp.bezier_points.add(len(pts)-1)
 for b,p in zip(sp.bezier_points,pts):b.co=p;b.handle_left_type='AUTO';b.handle_right_type='AUTO'
 o=bpy.data.objects.new(name,c);bpy.context.collection.objects.link(o)
 if material:c.materials.append(material)
 activate(o);bpy.ops.object.convert(target='MESH')
 return bpy.context.object
def ball(name,p,r,material=None):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=10,radius=r,location=p);o=bpy.context.object;o.name=name
 if material:o.data.materials.append(material)
 for f in o.data.polygons:f.use_smooth=True
 return o
def box(name,xyz,size,m=None,bevel=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=xyz);o=bpy.context.object;o.name=name;o.dimensions=size
 activate(o);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if m:o.data.materials.append(m)
 if bevel:
  mo=o.modifiers.new('Soft edges','BEVEL');mo.width=bevel;mo.segments=3;bpy.ops.object.modifier_apply(modifier=mo.name)
 return o
def join_and_remesh(name,obs,voxel=.035):
 bpy.ops.object.select_all(action='DESELECT')
 for o in obs:o.select_set(True)
 bpy.context.view_layer.objects.active=obs[0];bpy.ops.object.join()
 o=bpy.context.object;o.name=name;activate(o);bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
 o.data.remesh_voxel_size=voxel;bpy.ops.object.voxel_remesh()
 mo=o.modifiers.new('Regularize voxel surface','SMOOTH');mo.factor=.6;mo.iterations=5;bpy.ops.object.modifier_apply(modifier=mo.name)
 for f in o.data.polygons:f.use_smooth=True
 return o
def boolean(o,other,op):
 activate(o);mo=o.modifiers.new('Geometric '+op.lower(),'BOOLEAN');mo.operation=op;mo.solver='EXACT';mo.object=other;bpy.ops.object.modifier_apply(modifier=mo.name)
def remove(o):
 bpy.data.objects.remove(o,do_unlink=True)
# Physically continuous three-dimensional basal graph. Some vertical glands
# join a shared network; several ends are blind. Adult anatomy varies.
A=(-2.45,-.95,.26); B=(-.9,-1.1,.38); C=(.67,-.72,.27);D=(2.18,-1.05,.36)
E=(-2.05,1.05,.32); F=(-.45,.85,.35); G=(1.22,1.10,.27)
paths=[
 [A,(-1.75,-1.24,.29),B,(-.05,-1.0,.31),C,(1.4,-.98,.38),D],
 [E,(-1.2,1.17,.32),F,(.45,.72,.31),G,(2.26,.94,.32)],
 [A,(-2.12,-.35,.35),(-2.18,.42,.31),E],
 [B,(-.87,-.22,.29),(-.58,.28,.38),F],
 [C,(.85,.08,.34),(.97,.62,.34),G],
 [D,(2.32,-1.48,.34),(2.46,-1.7,.3)],
 [E,(-2.60,1.33,.28),(-2.72,1.60,.34)],
 [F,(-.36,1.45,.32),(-.12,1.70,.29)]
]
roots=[A,B,C,D,E,F,G]
tops=[]
for i,p in enumerate(roots):
 x,y,z=p;phase=.9+i*1.81
 q=[p,(x+.25*cos(phase),y+.19*sin(phase),.86),
    (x+.32*sin(phase+1.1),y+.25*cos(phase+.9),1.64),
    (x+.26*cos(phase+.4),y+.19*sin(phase+2),2.45),
    (x+.12*sin(phase),y+.12*cos(phase),3.05)]
 paths.append(q);tops.append(q[-1])
# Outer tissue volume sweeps, smaller matching lumen network; endpoints
# of vertical lumina continue a little beyond epithelium to create real mouths.
def build_volume(inner=False):
 obs=[]
 for i,seq in enumerate(paths):
  pts=list(seq);r=(.102 if i<8 else .105) if inner else (.181 if i<8 else .193)
  if inner and i>=8:
   a,b=Vector(pts[-2]),Vector(pts[-1]);pts[-1]=tuple(b+(b-a).normalized()*.27)
  obs.append(mesh_curve(('Lumen' if inner else 'Epithelial volume')+' path %02d'%i,pts,r))
  for p in (pts[0],pts[-1]):
   # The exterior and inner ends have rounding; lumen blind ends remain shorter.
   obs.append(ball('Rounded junction/end',p,r))
 return join_and_remesh('Connected lumen volume' if inner else 'Connected epithelial envelope',obs)
def topology(o):
 bm=bmesh.new();bm.from_mesh(o.data);bad=sum(not e.is_manifold for e in bm.edges)
 unseen=set(bm.verts);parts=0
 while unseen:
  parts+=1;stack=[unseen.pop()]
  while stack:
   v=stack.pop()
   for e in v.link_edges:
    w=e.other_vert(v)
    if w in unseen:unseen.remove(w);stack.append(w)
 bm.free();return {'vertices':len(o.data.vertices),'faces':len(o.data.polygons),'nonmanifold_edges':bad,'components':parts}
def color_shell(o):
 for ma in (bas,func,lumen):o.data.materials.append(ma)
 # Cut surface remains the same continuous gland. A soft color transition
 # is intentionally replaced by a clear compartment band for readability.
 for f in o.data.polygons:
  z=f.center.z
  f.material_index=0 if z<.60 else 1
  if z>3.03:f.material_index=2
def clone(o,name,scene):
 n=o.copy();n.data=o.data.copy();n.name=name;scene.collection.objects.link(n);return n
def label(name,body,loc,size,scene,rotation=None):
 c=bpy.data.curves.new(name,'FONT');c.body=body;c.size=size;c.align_x='CENTER';c.align_y='CENTER';c.extrude=.0004;c.materials.append(mark)
 ob=bpy.data.objects.new(name,c);scene.collection.objects.link(ob);ob.location=loc
 if rotation:ob.rotation_euler=rotation
 return ob
def lighting(s,camera_pos,look,scale,res=(960,760)):
 w=bpy.data.worlds.new(s.name+' | studio');w.use_nodes=True;s.world=w;w.node_tree.nodes['Background'].inputs[0].default_value=(.71,.77,.81,1);w.node_tree.nodes['Background'].inputs[1].default_value=.55
 for n,pos,energy,size,col in [('Key',(-4,-6,8),950,6,(1,.9,.85)),('Fill',(5,-2,5),550,5,(.83,.93,1)),('Rim',(1,5,6),1100,5,(1,.9,.83))]:
  bpy.ops.object.light_add(type='AREA',location=pos);o=bpy.context.object;o.name=n;o.data.energy=energy;o.data.shape='DISK';o.data.size=size;o.data.color=col;o.rotation_euler=(Vector(look)-o.location).to_track_quat('-Z','Y').to_euler()
 bpy.ops.object.camera_add(location=camera_pos);o=bpy.context.object;o.name='Teaching camera';o.rotation_euler=(Vector(look)-o.location).to_track_quat('-Z','Y').to_euler();o.data.type='ORTHO';o.data.ortho_scale=scale;s.camera=o
 s.render.engine='CYCLES';s.cycles.samples=72;s.cycles.use_denoising=False;s.cycles.max_bounces=5;s.render.resolution_x,s.render.resolution_y=res;s.render.resolution_percentage=100
 s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=87
 try:s.view_settings.view_transform='AgX'
 except:s.view_settings.view_transform='Filmic'
 s.render.film_transparent=False
 return o
def render(s,name):
 s.render.filepath=os.path.join(out,name+'.jpg');bpy.ops.render.render(write_still=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
s=bpy.context.scene;s.name='01 | Human basal gland network - isolated 3D'
outer=build_volume(False);inner=build_volume(True);print('OUTER BEFORE',topology(outer));print('LUMEN BEFORE',topology(inner))
filled=clone(outer,'Hidden filled outer gland envelope',s);filled.hide_render=True;filled.hide_set(True)
boolean(outer,inner,'DIFFERENCE');outer.name='Continuous hollow epithelial gland network';color_shell(outer)
print('SHELL',topology(outer))
# Retain an editable, hidden lumen cutter for validation and regeneration.
inner.hide_render=True;inner.hide_set(True);inner.name='Hidden connected lumen validation mesh'
# The display uses a narrow back reference wall and myometrial deck, not a solid tissue block.
box('Myometrial reference bed',(0,0,-.16),(6.2,4.0,.28),muscle,.06)
for i in range(12):
 y=-1.8+i*.32
 mesh_curve('Reference myometrial fascicle %02d'%i,[(-2.92,y,-.008),(-1.1,y+.05,.005),(1.15,y-.04,.006),(2.90,y,.0)],.036,fiber)
# Reference depth markers at back edge, not actual stroma volume.
box('Basalis reference back band',(0,1.96,.28),(6.2,.09,.55),basst,.025)
box('Functionalis reference back panel',(0,2.0,1.84),(6.2,.06,2.56),stroma,.025)
# Labels face camera and sit off anatomy at outer edges; no leader ambiguity.
cam=lighting(s,(6.7,-9.7,8.2),(0,0,1.41),8.9)
s['Color key']='Rose: functionalis glands; plum: basal gland network; rear muted bands: compartment reference, not tissue block.'
render(s,'endometrial-network-3d')
# True planar slices of the original gland shell and lumen network. A thin
# cut gives distinct epithelial rings at functionalis and a connected plexus at basalis.
for i,(Z,name,title) in enumerate([(1.62,'endometrial-functional-section','02 | Functional layer - transverse section'),(.34,'endometrial-basal-section','03 | Basal layer - transverse section')]):
 sc=bpy.data.scenes.new(title);bpy.context.window.scene=sc
 cut=clone(outer,'Actual gland shell intersected with section slab',sc);cut.hide_render=False;cut.hide_set(False)
 cutter=box('Section volume',(0,0,Z),(6.25,4.05,.10),None)
 boolean(cut,cutter,'INTERSECT');remove(cutter);print(name,topology(cut))
 cut.data.materials.clear();cut.data.materials.append(func if i==0 else bas)
 for poly in cut.data.polygons:poly.material_index=0;poly.use_smooth=abs(poly.normal.z)<.8
 envelope=clone(filled,'Filled gland envelope cutter',sc);envelope.hide_set(False);envelope.hide_render=False
 tissue=box('Section of surrounding stroma',(0,0,Z-.011),(6.18,4.0,.090),stroma if i==0 else basst,.016)
 boolean(tissue,envelope,'DIFFERENCE');remove(envelope)
 # Sparse nuclear profiles on the cut stromal plane, never inside the gland lumen.
 bm=bmesh.new();bm.from_mesh(cut.data);tree=BVHTree.FromBMesh(bm)
 for j in range(210):
  x=random.uniform(-2.96,2.96);y=random.uniform(-1.87,1.87);pos=Vector((x,y,Z+.034));near=tree.find_nearest(pos)
  if near[3] is None or near[3]<.19:continue
  n=ball('Representative stromal nuclear profile',pos,.036,nuc);n.scale=(.70,1.35,.18);n.rotation_euler.z=random.uniform(0,pi)
 bm.free()
 # Position the visible cut face above the studio slab. Actual lumina remain holes.
 box('Pale section backing',(0,0,Z-.15),(6.29,4.11,.08),plane,.025)
 cam=lighting(sc,(0,-.7,Z+10),(0,0,Z),7.5,(960,720))
 render(sc,name)
bpy.context.window.scene=s
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'endometrial-gland-network.blend'),compress=True)
