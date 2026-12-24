"""HistoLab original schematic thyroid follicle; Blender 4.x, no external assets.
Run: blender -b -t 8 --python scripts/render-follicle.py -- /path/to/render-directory [still|animation]
Schematic only, not a measured reconstruction or a micrograph.
"""
import bpy, math, os, sys, random
from mathutils import Vector
from math import sin,cos,pi
out=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else '/tmp/histolab-follicle'
mode=sys.argv[sys.argv.index('--')+2] if '--' in sys.argv and len(sys.argv)>sys.argv.index('--')+2 else 'still'
os.makedirs(out,exist_ok=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
def material(name,c,rough=.42,metal=0):
 m=bpy.data.materials.new(name); m.diffuse_color=(*c,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
 return m
colloid=material('Colloid · thyroglobulin-rich luminal contents',(0.95,.37,.48),.28)
cytos=[material('Thyrocyte cytoplasm %d'%i,(.12+.027*i,.56+.025*i,.68+.018*i),.38) for i in range(5)]
nuc=material('Thyrocyte nucleus · violet',(.18,.06,.33),.32)
lamina=material('Basal lamina · amber',(.92,.62,.19),.42)
cap=material('Capillary endothelial wall · muted red',(.65,.14,.17),.38)
blood=material('Erythrocyte · red',(.53,.035,.06),.35)
matrix=material('Interfollicular stroma · pale silver',(.68,.82,.86),.48)
def mesh(name,vs,fs,mat,smooth=False):
 me=bpy.data.meshes.new(name+' geometry');me.from_pydata(vs,[],fs);me.update();ob=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(ob);ob.data.materials.append(mat)
 for p in me.polygons:p.use_smooth=smooth
 return ob
def spherical(r,t,p):return (r*sin(t)*cos(p),r*sin(t)*sin(p),r*cos(t))
def sector(name,ri,ro,t0,t1,p0,p1,mat,nt=3,np=3):
 # Thick curved epithelial wedge with both apical and basal surfaces, and radial walls.
 vs=[];faces=[]
 for r in [ri,ro]:
  for i in range(nt+1):
   for j in range(np+1):
    vs.append(spherical(r,t0+(t1-t0)*i/nt,p0+(p1-p0)*j/np))
 N=(nt+1)*(np+1)
 def idx(layer,i,j):return layer*N+i*(np+1)+j
 for i in range(nt):
  for j in range(np):
   faces.append((idx(0,i,j),idx(0,i,j+1),idx(0,i+1,j+1),idx(0,i+1,j)))
   faces.append((idx(1,i,j),idx(1,i+1,j),idx(1,i+1,j+1),idx(1,i,j+1)))
 for i in range(nt):
  faces.extend([(idx(0,i,0),idx(0,i+1,0),idx(1,i+1,0),idx(1,i,0)),(idx(0,i,np),idx(1,i,np),idx(1,i+1,np),idx(0,i+1,np))])
 for j in range(np):
  faces.extend([(idx(0,0,j),idx(1,0,j),idx(1,0,j+1),idx(0,0,j+1)),(idx(0,nt,j),idx(0,nt,j+1),idx(1,nt,j+1),idx(1,nt,j))])
 ob=mesh(name,vs,faces,mat)
 be=ob.modifiers.new('Subtle biological edge rounding','BEVEL');be.width=.025;be.segments=2
 return ob
def uv_sphere(name,loc,scales,mat):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,location=loc);ob=bpy.context.object;ob.name=name;ob.scale=scales;ob.data.materials.append(mat)
 for f in ob.data.polygons:f.use_smooth=True
 return ob
def curve(name,pts,r,mat):
 c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3
 s=c.splines.new('POLY');s.points.add(len(pts)-1)
 for p,co in zip(s.points,pts):p.co=(*co,1)
 ob=bpy.data.objects.new(name,c);bpy.context.collection.objects.link(ob);ob.data.materials.append(mat);return ob
# Posterior half of lumen; front plane is deliberately exposed by the section.
r=1.72; v=[];F=[];nt=40;np=44
for i in range(nt+1):
 t=pi*i/nt
 for j in range(np+1):v.append(spherical(r,t,pi*j/np))
for i in range(nt):
 for j in range(np):
  a=i*(np+1)+j;F.append((a,a+1,a+np+2,a+np+1))
# Flat cut surface on y=0, with its perimeter sharing spherical vertices.
ring=[i*(np+1) for i in range(nt+1)]+[i*(np+1)+np for i in range(nt-1,0,-1)]
F.append(tuple(reversed(ring)))
volume=mesh('Colloid | exposed hemispherical lumen',v,F,colloid,True)
volume.data.polygons[-1].use_smooth=False
# A single radial layer, with distinct cell-cell junctions.
random.seed(32);N=13
for i in range(N):
 t0=pi*i/N;t1=pi*(i+1)/N;tm=(t0+t1)/2
 n=max(2,round(13*sin(tm)))
 for j in range(n):
  p0=pi*j/n;p1=pi*(j+1)/n
  # thin seams between epithelial cells, never a second layer
  gap=.011
  ob=sector('Simple cuboidal thyrocyte | band %02d cell %02d'%(i,j),1.76,2.18,max(.009,t0+gap),min(pi-.009,t1-gap),p0+(gap if j else 0),p1-(gap if j<n-1 else 0),random.choice(cytos))
  # Cut-face nuclei visible at the exposed transection, rather than floating in colloid.
  if j in (0,n-1):
   phi=0 if j==0 else pi; pos=spherical(1.98,tm,phi)
   ob=uv_sphere('Nucleus | exposed cut thyrocyte', (pos[0],.015,pos[2]),(.118,.044,.115),nuc)
# Fine lamina visible as a circumferential line on the cut surface.
curve('Basal lamina | exposed cut boundary',[spherical(2.225,2*pi*i/144,0) for i in range(145)],.030,lamina)
# Curving capillary loops lie outside the epithelium with a small gap.
for side in (-1,1):
 pts=[]
 for i in range(70):
  u=i/69; ang=-.95+1.85*u; rr=2.60+.065*sin(2*pi*u)
  pts.append((side*rr*cos(ang),.33+.16*sin(pi*u),rr*sin(ang)))
 curve('Capillary | extrafollicular vascular loop '+str(side),pts,.115,cap)
 # Vessel walls are schematic; erythrocytes are not overlaid on the exterior.
# Studio, clean colors and no extraneous object labels embedded in the render.
world=bpy.data.worlds.new('Soft blue studio');scene.world=world;world.use_nodes=True;world.node_tree.nodes['Background'].inputs[0].default_value=(.12,.17,.22,1);world.node_tree.nodes['Background'].inputs[1].default_value=.55
def area(name,loc,power,size,color):
 bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.name=name;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=color;o.rotation_euler=(Vector((0,0,0))-o.location).to_track_quat('-Z','Y').to_euler()
area('Key',(-5,-7,7),1100,7,(.86,.94,1));area('Warm fill',(5,-4,3),620,5,(1,.83,.77));area('Rim',(0,5,5),1350,5,(.69,.87,1))
# Slightly oblique anterior view: the cut face and real curved cell layer remain visible.
bpy.ops.object.camera_add();cam=bpy.context.object;cam.name='Teaching camera | cutaway';cam.data.type='ORTHO';cam.data.ortho_scale=7.6;scene.camera=cam
def camera(angle):
 cam.location=(9*sin(angle),-9*cos(angle),3.9);cam.rotation_euler=(Vector((0,.15,0))-cam.location).to_track_quat('-Z','Y').to_euler()
camera(.68)
scene.render.engine='CYCLES';scene.cycles.samples=48;scene.cycles.use_denoising=False;scene.cycles.max_bounces=4;scene.cycles.diffuse_bounces=2;scene.cycles.glossy_bounces=2;scene.render.use_persistent_data=True
scene.render.resolution_x=960;scene.render.resolution_y=640;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.film_transparent=False
scene.view_settings.view_transform='AgX'
scene.render.fps=12
scene.frame_start=1;scene.frame_end=36
for i in range(1,37):
 angle=.68+.29*sin(2*pi*(i-1)/36)
 camera(angle);cam.keyframe_insert('location',frame=i);cam.keyframe_insert('rotation_euler',frame=i)
scene.frame_set(1)
scene['teaching_note']='Schematic half-section. One layer of follicular epithelium; colloid in lumen; basal lamina and capillaries outside. Not a micrograph or scale model.'
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'thyroid-follicle.blend'))
if mode=='still':
 scene.render.filepath=os.path.join(out,'still.png');bpy.ops.render.render(write_still=True)
else:
 scene.render.resolution_x=720;scene.render.resolution_y=480;scene.cycles.samples=20
 scene.render.filepath=os.path.join(out,'frame_');bpy.ops.render.render(animation=True)
