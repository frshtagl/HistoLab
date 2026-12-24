"""Original schematic thyrocyte secretory pathway cutaways (not specimen geometry).
blender -b -t 8 --python scripts/render-tg-retention.py -- /path/to/output
"""
import bpy, math, os, sys, random
from mathutils import Vector
from math import sin,cos,pi
out=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else '/tmp/histolab-tg'
os.makedirs(out,exist_ok=True)
def mat(name,col,rough=.45):
 m=bpy.data.materials.new(name);m.diffuse_color=(*col,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*col,1);p.inputs['Roughness'].default_value=rough
 return m
cyt=mat('Cell body | pale aqueous blue',(.42,.69,.76))
mem=mat('Cell surface | deep blue',(.075,.29,.39))
basal=mat('Basal lamina | ochre',(.73,.48,.22))
er=mat('Rough endoplasmic reticulum | teal',(.035,.49,.46),.29)
interior=mat('ER interior | pale turquoise',(.24,.80,.72))
ribo=mat('Ribosomes | navy',(.035,.10,.19))
nuc=mat('Nucleus | blue-violet',(.27,.13,.48))
golgi=mat('Golgi | orange',(.98,.50,.10),.3)
cargo=mat('Tg symbolic cargo | gold',(.97,.76,.12),.27)
colloid=mat('Extracellular colloid | rose',(.9,.24,.38),.42)
vessel=mat('Blood-facing stroma | warm coral',(.68,.32,.33))
def mesh(n,vs,fs,m):
 d=bpy.data.meshes.new(n+' mesh');d.from_pydata(vs,[],fs);d.update()
 o=bpy.data.objects.new(n,d);bpy.context.collection.objects.link(o);d.materials.append(m);return o
def ell(n,loc,sca,m,seg=24):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=max(8,seg//2),location=loc);o=bpy.context.object;o.name=n;o.scale=sca;o.data.materials.append(m)
 for p in o.data.polygons:p.use_smooth=True
 return o
def box(n,loc,sca,m,bevel=.07):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=n;o.dimensions=sca;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(m)
 b=o.modifiers.new('Softened cut edges','BEVEL');b.width=bevel;b.segments=3
 o.modifiers.new('Face normals','WEIGHTED_NORMAL');return o
def tube(n,coords,r,m):
 c=bpy.data.curves.new(n,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3;s=c.splines.new('POLY');s.points.add(len(coords)-1)
 for p,v in zip(s.points,coords):p.co=(*v,1)
 o=bpy.data.objects.new(n,c);bpy.context.collection.objects.link(o);c.materials.append(m);return o
def sac(n,cx,cz,rx,rz,y0=.0,depth=.44,affected=False):
 # open half-ellipsoid in positive y, lined outer surface with a visible aperture edge.
 vs=[];fs=[];nt=26;np=17
 for i in range(nt+1):
  t=2*pi*i/nt
  for j in range(np+1):
   a=pi/2*j/np
   vs.append((cx+rx*cos(t)*cos(a),y0+depth*sin(a),cz+rz*sin(t)*cos(a)))
 for i in range(nt):
  for j in range(np):
   k=i*(np+1)+j;fs.append((k,k+1,k+np+2,k+np+1))
 o=mesh(n+' membrane',vs,fs,interior)
 for p in o.data.polygons:p.use_smooth=True
 tube(n+' sectioned membrane rim',[(cx+rx*cos(t),y0,cz+rz*sin(t)) for t in [2*pi*i/80 for i in range(81)]],.048,er)
 # membrane-bound ribosomes outside the cut rim, not inside the lumen
 for i in range(17):
  t=2*pi*i/17
  ell(n+' ribosome',(cx+(rx+.045)*cos(t),y0+.06,cz+(rz+.05)*sin(t)),(.038,.038,.038),ribo,12)
 for i in range(9 if affected else 2):
  t=i*2.4;rad=.45 if i%2 else .65
  ell(n+' representative Tg cargo',(cx+rx*rad*cos(t),y0+.025,cz+rz*rad*sin(t)),(.05,.05,.05),cargo,12)
def create(affected):
 # Shared open-faced cytoplasmic teaching volume; same visual scale and orientation.
 box('Cytoplasm | posterior cut surface',(0,.65,0),(4.0,.30,4.6),cyt)
 for side in [-1,1]:
  box('Lateral membrane', (side*2.05,.18,0),(.10,1.08,4.60),mem,.025)
 box('Apical membrane | lumen-facing',(0,.18,2.22),(4.1,1.08,.09),mem,.025)
 box('Basal membrane | stromal-facing',(0,.18,-2.25),(4.1,1.08,.09),mem,.025)
 box('Basal lamina',(0,.18,-2.40),(4.35,1.18,.13),basal,.04)
 box('Stromal teaching strip',(0,.16,-2.61),(4.65,1.26,.23),vessel,.08)
 # Nucleus in the basal half; front-open organelles are enlarged for teaching.
 ell('Follicular cell nucleus',(1.05,.04,-1.22),(.74,.36,.68),nuc)
 ell('Nucleolus',(1.2,-.30,-1.1),(.17,.07,.14),ribo)
 for i in range(5):
  z=-1.70+i*.73
  sac('RER cisterna %02d'%i,-.85+.07*sin(i),z,.91,.27 if affected else .105,y0=-.025,depth=.47,affected=affected)
 # Golgi cisternae above the nucleus alongside the ER.
 for i in range(4):
  z=.30+i*.19
  tube('Golgi cisterna %02d'%i,[(.98+.65*cos(a),.10+.05*cos(2*a),z+.18*sin(a)) for a in [pi*(1.12+i*.0)+pi*.78*j/48 for j in range(49)]],.075,golgi)
 # Some normal cargo reaches Golgi and apical transport vesicles. Retention model has sparse cargo.
 for i in range(5 if not affected else 1):
  pos=(.70+.66*cos(i*1.72),-.06,1.08+.20*i)
  ell('Apical transport vesicle',pos,(.13,.13,.13),golgi)
  ell('Tg cargo in vesicle',(pos[0],pos[1]-.105,pos[2]),(.055,.04,.055),cargo,12)
 # A separate luminal volume beyond the apical cell boundary, never intracellular.
 box('Luminal extracellular compartment',(0,.28,2.78),(4.08,.93,.92),colloid,.12)
 for i in range(20 if not affected else 3):
  x=-1.75+(i%10)*.38;z=2.58+(i//10)*.39
  ell('Tg symbolic luminal cargo',(x,-.22,z),(.072,.055,.072),cargo,12)
 for j in range(17):
  x=-1.86+j*.23;ell('Apical microvillus',(x,-.11,2.33),(.041,.045,.10),mem,12)
def setup(scene):
 world=bpy.data.worlds.new('HistoLab studio');world.use_nodes=True;scene.world=world
 world.node_tree.nodes['Background'].inputs[0].default_value=(.095,.15,.20,1);world.node_tree.nodes['Background'].inputs[1].default_value=.75
 for n,loc,power,size,col in [('Key',(-5,-7,7),1350,5,(.88,.95,1)),('Fill',(6,-4,4),800,5,(1,.90,.79)),('Rim',(0,4,6),1200,4,(.67,.9,1))]:
  bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.name=n;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=col;o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
 bpy.ops.object.camera_add(location=(3,-12,3.2));o=bpy.context.object;o.name='Matched oblique teaching camera';o.rotation_euler=(Vector((0,0,.22))-o.location).to_track_quat('-Z','Y').to_euler();o.data.type='ORTHO';o.data.ortho_scale=9.3;scene.camera=o
 scene.render.engine='CYCLES';scene.cycles.samples=128;scene.cycles.use_denoising=False;scene.cycles.max_bounces=4
 scene.render.resolution_x=960;scene.render.resolution_y=720;scene.render.resolution_percentage=100
 scene.render.image_settings.file_format='JPEG';scene.render.image_settings.quality=89;scene.view_settings.view_transform='AgX'
for i in range(2):
 if i==0:
  scene=bpy.context.scene;bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 else:
  scene=bpy.data.scenes.new('02 | ER retention teaching example');bpy.context.window.scene=scene
 scene.name=['01 | Normal Tg secretory route','02 | ER retention teaching example'][i]
 create(bool(i));setup(scene)
 scene.render.filepath=os.path.join(out,['tg-normal.jpg','tg-retention.jpg'][i]);bpy.ops.render.render(write_still=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'tg-secretory-pathway.blend'))
