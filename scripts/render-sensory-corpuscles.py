"""Original human sensory corpuscle teaching cutaways (normalized geometry).
Blender 3.6+ geometry. Marker colors encode reported compartments, not IHC.
Human evidence: PMID 28163202, 38109982, 31867731.
blender -b -t 8 --python scripts/render-sensory-corpuscles.py -- /output
"""
import bpy, math, os, sys
from mathutils import Vector
from math import sin,cos,pi,sqrt
out=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else '/tmp/sensory'
os.makedirs(out,exist_ok=True)
def mat(name,color):
 m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
 bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*color,1);bs.inputs['Roughness'].default_value=.4
 return m
gold=mat('Sensory axon | gold',(.93,.53,.08))
glia=mat('Terminal glial lamellae | turquoise',(.045,.55,.50))
purple=mat('Lamellar cell nuclei | deep teal',(.035,.15,.21))
cd34=mat('CD34-associated endoneurial region | magenta',(.68,.13,.37))
outer=mat('GLUT1 and EMA-associated outer core | lilac',(.49,.37,.69))
outer2=mat('Outer-core lamellae | pale violet',(.67,.55,.82))
capsule=mat('Peripheral connective envelope | ivory',(.82,.67,.47))
myelin=mat('Proximal myelinated afferent | pale gold',(.79,.76,.31))
def mesh(name,verts,faces,material):
 d=bpy.data.meshes.new(name+' geometry');d.from_pydata(verts,[],faces);assert not d.validate();d.update()
 o=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(o);d.materials.append(material)
 for p in d.polygons:p.use_smooth=True
 return o
def shell(name,r0,r1,h,material,theta0=0,theta1=pi,phi0=.075,phi1=pi-.075,base=0):
 # Closed finite-thickness ellipsoidal sector with four genuine cut-face regions.
 nu,nv=52,64;vs=[];fs=[]
 full=abs(theta1-theta0-2*pi)<1e-6;nj=nv if full else nv+1
 for i in range(nu+1):
  p=phi0+(phi1-phi0)*i/nu
  for j in range(nj):
   a=theta0+(theta1-theta0)*j/nv
   for r in (r0,r1):vs.append((r*sin(p)*cos(a),r*sin(p)*sin(a),(base+h*r)*cos(p)))
 def k(i,j,t):return 2*(i*nj+(j%nj))+t
 for i in range(nu):
  for j in range(nv):
   fs.extend([(k(i,j,0),k(i,j+1,0),k(i+1,j+1,0),k(i+1,j,0)),(k(i,j,1),k(i+1,j,1),k(i+1,j+1,1),k(i,j+1,1))])
  for j in (() if full else (0,nv)):fs.append((k(i,j,0),k(i+1,j,0),k(i+1,j,1),k(i,j,1)))
 for i in (0,nu):
  for j in range(nv):fs.append((k(i,j,0),k(i,j,1),k(i,j+1,1),k(i,j+1,0)))
 # Correct inconsistent normals via bmesh if necessary.
 ob=mesh(name,vs,fs,material)
 import bmesh
 bm=bmesh.new();bm.from_mesh(ob.data);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(ob.data);bm.free()
 return ob
def ell(name,loc,scale,material):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,location=loc)
 o=bpy.context.object;o.name=name;o.scale=scale;o.data.materials.append(material)
 for p in o.data.polygons:p.use_smooth=True
 return o
def line(name,coords,r,material):
 d=bpy.data.curves.new(name+' geometry','CURVE');d.dimensions='3D';d.bevel_depth=r;d.bevel_resolution=5;d.resolution_u=16
 sp=d.splines.new('BEZIER');sp.bezier_points.add(len(coords)-1)
 for p,c in zip(sp.bezier_points,coords):p.co=c;p.handle_left_type='AUTO';p.handle_right_type='AUTO'
 o=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(o);d.materials.append(material);return o
def setup(s,camera,scale,target=(0,0,0)):
 w=bpy.data.worlds.new('Sensory corpuscle teaching studio');w.use_nodes=True;s.world=w;w.node_tree.nodes['Background'].inputs[0].default_value=(.055,.08,.12,1);w.node_tree.nodes['Background'].inputs[1].default_value=.65
 for n,l,power,size,c in [('Key',(-3,-5,7),1100,5,(.95,.97,1)),('Fill',(5,-4,2),800,4,(1,.91,.82)),('Rim',(0,5,5),1300,4,(.76,.86,1))]:
  bpy.ops.object.light_add(type='AREA',location=l);o=bpy.context.object;o.name=n;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=c;o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
 bpy.ops.object.camera_add(location=camera);o=bpy.context.object;o.name='Orthographic teaching camera';o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler();o.data.type='ORTHO';o.data.ortho_scale=scale;s.camera=o
 s.render.engine='CYCLES';s.cycles.samples=64;s.cycles.use_denoising=False;s.cycles.max_bounces=4
 s.render.resolution_x=800;s.render.resolution_y=680;s.render.resolution_percentage=100;s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=94
 try:s.view_settings.view_transform='AgX'
 except:s.view_settings.view_transform='Filmic'
 s['Scope']='Normalized schematic cutaway, not a measured human corpuscle; colors, lamellar counts and thickness are illustrative.'
def render(s,f):
 s.render.filepath=os.path.join(out,f);bpy.ops.render.render(write_still=True)
def new(name):
 s=bpy.data.scenes.new(name);bpy.context.window.scene=s;return s
def pacinian(transverse=False):
 # Nested half-ellipsoidal shells. Transverse sample retains a thin curved slab
 # with real annular faces, showing the axon at the center.
 a,b=(pi/2-.15,pi/2+.15) if transverse else (.075,pi-.075)
 t0,t1=(0,2*pi) if transverse else (-.04,pi+.04)
 for i in range(10):
  r=.56+i*.132
  shell('Pacinian | outer core lamella %02d'%(i+1),r,r+.073,.64,outer if i%2 else outer2,t0,t1,a,b,1.65)
 shell('Pacinian | connective envelope',1.88,1.96,.64,capsule,t0,t1,a,b,1.65)
 shell('Pacinian | CD34-associated intermediate layer',.385,.49,.9,cd34,t0,t1,a,b,1.4)
 # A glial inner core in paired hemilamellae; clefts retained (schematic).
 for i,r in enumerate((.13,.21,.29)):
  for side,(lo,hi) in enumerate(((.09,pi-.09),(pi+.09,2*pi-.09))):
   if not transverse and side==1:continue
   shell('Pacinian | inner glial hemilamella %d-%d'%(i+1,side+1),r,r+.05,.9,glia,lo,hi,a,b,1.4)
 if transverse:
  ell('Pacinian | central axon cross-section',(0,0,0),(.105,.105,.25),gold)
 else:
  line('Pacinian | central unmyelinated axon',[(0,0,-2.88),(0,0,-1.8),(0,0,-.6),(0,0,.6),(0,0,1.42)],.105,gold)
  ell('Pacinian | proximal myelin segment',(0,0,-2.9),(.16,.16,.25),myelin)
s=bpy.context.scene
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
s.name='01 | Pacinian corpuscle — longitudinal cutaway'
pacinian();setup(s,(2.8,-14,3.0),7.55)
s['Human evidence']='PMID 28163202; CD34 intermediate layer separates neural and non-neural compartments.'
render(s,'pacinian-longitudinal.jpg')
s2=new('02 | Pacinian corpuscle — transverse slab')
pacinian(True);setup(s2,(3.0,-5,13),5.6)
s2['Human evidence']='PMID 28163202; paired inner core and outer lamellae; model not a histologic slice.'
render(s2,'pacinian-transverse.jpg')
s3=new('03 | Meissner corpuscle — papillary terminal lamellae')
# Compact elongated capsule, opening in front; thin stack of lobulated plates
# with varying lateral offsets and an entering, winding terminal axon.
shell('Meissner | partial CD34-associated capsule',1.04,1.11,2.1,cd34,0,pi,.10,pi-.10)
for i in range(12):
 z=-1.85+i*.32
 rr=sqrt(max(.08,1-(z/2.18)**2))
 x=.10*sin(i*1.3)
 # oblate, gently sloped lamellar processes with nonidentical shapes
 ob=ell('Meissner | glial lamellar process %02d'%(i+1),(x,.07,z),(.97*rr,.70*rr,.085+.013*sin(i)),glia)
 ob.rotation_euler[1]=.14*sin(i*.85)
 if i%2==0:
  n=ell('Meissner | terminal glial cell nuclear profile %02d'%(i+1),(x+.58*rr,-.13,z),(.18*rr,.105,.05),purple)
  n.rotation_euler[1]=ob.rotation_euler[1]
pts=[(0,-.06,-2.75),(0,-.18,-2.16)]
for i in range(12):
 z=-1.69+i*.32;rr=sqrt(max(.08,1-(z/2.19)**2))
 pts.append(((-1)**i*(.38+.13*cos(i*1.53))*rr,-(.45+.085*sin(i*.81))*rr,z+.025*sin(i)))
pts.append((.06,-.12,2.02))
line('Meissner | winding sensory axon',pts,.077,gold)
ell('Meissner | proximal myelin segment',(0,-.05,-2.68),(.12,.12,.20),myelin)
setup(s3,(2,-12,2.8),6.85,target=(0,0,-.18))
s3['Human evidence']='PMID 38109982; axonal markers and S100 lamellar cells, variable lobulation. PMID 31867731; partial or complete CD34-positive capsule.'
render(s3,'meissner-cutaway.jpg')
bpy.context.window.scene=s
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'HistoLab-sensory-corpuscles.blend'),compress=True)
