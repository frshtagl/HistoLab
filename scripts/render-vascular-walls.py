"""Original comparative 3D cutaways, normalized lumina. Not measured human anatomy.
Blender 3.6+; run blender -b -t 8 --python scripts/render-vascular-walls.py -- /output
Representative layers enlarged/reduced in number; colors are teaching conventions.
"""
import bpy, sys, os, math, random
from mathutils import Vector
from math import cos,sin,pi
out=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else '/tmp/vascular-walls'
os.makedirs(out,exist_ok=True)
def mat(name,c):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=.53
 return m
endo=mat('Endothelium | teal',(.06,.47,.43))
intima=mat('Subendothelial connective tissue | pale teal',(.37,.73,.67))
media=mat('Smooth muscle rich media | rose',(.65,.23,.32))
elastic=mat('Elastic lamella | violet',(.24,.11,.40))
advent=mat('Collagen-rich adventitia | tan',(.74,.48,.26))
nucleus=mat('Representative nuclei | deep rose',(.30,.07,.15))
endn=mat('Endothelial nuclei | deep teal',(.025,.20,.21))
bundle=mat('Longitudinal adventitial muscle | rose',(.61,.19,.27))
rng=random.Random(412)
a0=-pi/4;a1=5*pi/4; zs=1.65
def radial(r,a,z,vein=False,wiggle=0):
 return (r*cos(a)*(1+.025*sin(3*a) if vein else 1)+wiggle*cos(a),r*sin(a)*(.82 if vein else 1)+wiggle*sin(a),z)
def ring(name,r0,r1,m,vein=False,amp=0):
 n=144;verts=[];faces=[]
 for j in range(n+1):
  a=a0+(a1-a0)*j/n
  w=amp*sin(13*a)
  for r,z in [(r0,-zs),(r1,-zs),(r1,zs),(r0,zs)]:verts.append(radial(r,a,z,vein,w))
 for j in range(n):
  k=4*j
  for i in range(4):
   t=(i+1)%4;faces.append((k+i,k+t,k+4+t,k+4+i))
 faces+=[(0,3,2,1),(4*n,4*n+1,4*n+2,4*n+3)]
 d=bpy.data.meshes.new(name+' | mesh');d.from_pydata(verts,[],[tuple(reversed(f)) for f in faces]);d.update()
 ob=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(ob);d.materials.append(m)
 for i,p in enumerate(d.polygons):
  p.use_smooth=i<4*n and i%4 in (1,3)
 return ob
def ell(name,loc,scale,m,angle=0):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,location=loc)
 o=bpy.context.object;o.name=name;o.scale=scale;o.rotation_euler[2]=angle;o.data.materials.append(m)
 for p in o.data.polygons:p.use_smooth=True
def create(kind):
 vein=kind=='large-vein'
 ring('Luminal endothelium',1.08,1.115,endo,vein)
 ring('Subendothelial layer',1.115,1.19,intima,vein)
 if kind=='elastic':
  start=1.19
  for i in range(8):
   ring('Medial elastin sheet %02d (representative)'%(i+1),start,start+.045,elastic)
   ring('Interlamellar media %02d'%(i+1),start+.045,start+.137,media)
   start+=.137
  ring('Adventitia',start,start+.34,advent)
  bands=[(1.19+.137*i+.09) for i in range(8)]
 elif kind=='muscular':
  ring('Internal elastic lamina',1.19,1.25,elastic)
  ring('Predominantly smooth muscle media',1.25,2.1,media)
  ring('External elastic lamina',2.1,2.15,elastic)
  ring('Adventitia',2.15,2.51,advent)
  bands=[1.32+i*.13 for i in range(6)]
 else:
  ring('Thin media',1.19,1.46,media,True)
  ring('Thick collagenous adventitia',1.46,2.38,advent,True)
  bands=[1.26,1.39]
  # Elongated smooth muscle bundles are represented at the exposed radial cut
  # surfaces; axes align with the longitudinal vessel axis, not circumferential.
  for a,sgn in [(a0,-1),(a1,1)]:
   tx,ty=-sin(a),cos(a)*.82
   for r in [1.60,1.86,2.12]:
    x,y,z=radial(r,a,0,True)
    for z in [-1.12,-.02,1.12]:
     ell('Longitudinal adventitial bundle',(x+sgn*.015*tx,y+sgn*.015*ty,z),(.080,.054,.46),bundle,a)
  # Cross-cut bundle profiles on the superior adventitial surface.
  for i in range(18):
   a=a0+.12+(a1-a0-.24)*i/17
   for r in (1.61,1.85,2.10):
    ell('Adventitial bundle cross-section',radial(r,a,zs+.004,True),(.070,.047,.013),bundle,a)
 # Nuclei are shown only on the cut plane to avoid floating cells in volume.
 for j,r in enumerate(bands):
  for i in range(13):
   a=a0+.11+(a1-a0-.22)*(i+.15*(j%2))/13
   ell('Medial smooth muscle nuclear profile',radial(r,a,zs+.008,vein),(.065,.025,.012),nucleus,a+pi/2)
 # endothelial nuclear profiles are on the exposed luminal surface.
 for a in [a0+.14+i*(a1-a0-.28)/11 for i in range(12)]:
  for z in [-1.12,-.42,.31,1.04]:
   ell('Luminal endothelial nuclear profile',radial(1.075,a,z,vein),(.015,.070,.11),endn,a)
def setup(scene):
 w=bpy.data.worlds.new('Cool teaching studio');w.use_nodes=True;scene.world=w
 w.node_tree.nodes['Background'].inputs[0].default_value=(.12,.17,.22,1)
 w.node_tree.nodes['Background'].inputs[1].default_value=.75
 for n,loc,power,size,c in [('Key',(-4,-5,8),850,5,(.91,.96,1)),('Fill',(5,-4,4),700,4,(1,.9,.78)),('Rim',(0,4,6),1150,5,(.75,.87,1))]:
  bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.name=n;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=c;o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
 bpy.ops.object.camera_add(location=(0,-9,8.5));o=bpy.context.object;o.name='Matched top-oblique cutaway';o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler();o.data.type='ORTHO';o.data.ortho_scale=7.85;scene.camera=o
 scene.render.engine='CYCLES';scene.cycles.samples=72;scene.cycles.use_denoising=False;scene.cycles.max_bounces=4
 scene.render.resolution_x=800;scene.render.resolution_y=680;scene.render.resolution_percentage=100
 scene.render.image_settings.file_format='JPEG';scene.render.image_settings.quality=86
 try:scene.view_settings.view_transform='AgX'
 except:scene.view_settings.view_transform='Filmic'
for i,kind in enumerate(['elastic','muscular','large-vein']):
 if i==0:
  s=bpy.context.scene;bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 else:
  s=bpy.data.scenes.new(kind);bpy.context.window.scene=s
 s.name='%02d | %s vascular wall cutaway'%(i+1,kind.title())
 create(kind);setup(s);s.render.filepath=os.path.join(out,'wall-'+kind+'.jpg');bpy.ops.render.render(write_still=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'vascular-wall-cutaways.blend'))
