"""Original 3D developmental schematic, not measured human specimen geometry.
blender -b -t 8 --python scripts/render-folliculogenesis.py -- /path/to/output
Produces three separate stage stills plus a .blend scene atlas (optional retained source).
"""
import bpy, math, os, random, sys
from math import sin,cos,pi
from mathutils import Vector
out=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else '/tmp/histolab-folliculogenesis'
os.makedirs(out,exist_ok=True)
random.seed(725)
def mat(n,col,rough=.44):
 m=bpy.data.materials.new(n);m.diffuse_color=(*col,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*col,1);p.inputs['Roughness'].default_value=rough
 return m
cells=[mat('Precursor epithelium | %02d'%i,(.18+.018*i,.62+.025*i,.67+.019*i)) for i in range(5)]
polar=[mat('Polarizing / polarized thyrocyte | %02d'%i,(.14+.02*i,.49+.032*i,.64+.034*i)) for i in range(5)]
nuc=mat('Nuclei | violet',(.18,.075,.33),.34)
cleft=mat('Extracellular cleft | pale',(.72,.80,.88),.55)
colloid=mat('Early luminal colloid | pink',(.94,.32,.47),.30)
lamina=mat('Basal boundary | amber',(.98,.68,.26))
bed=mat('Stromal teaching base | ivory',(.64,.80,.82))
vessel=mat('Adjacent vessel schematic | red',(.60,.10,.16))
def mesh(n,v,f,m):
 me=bpy.data.meshes.new(n+' geometry');me.from_pydata(v,[],f);me.update()
 ob=bpy.data.objects.new(n,me);bpy.context.collection.objects.link(ob);me.materials.append(m)
 for p in me.polygons:p.use_smooth=True
 return ob
def ellipsoid(n,loc,sc,m,rough=0,orient=0):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16,location=loc);o=bpy.context.object;o.name=n
 if rough:
  for v in o.data.vertices:
   p=v.co;fac=1+rough*(sin(p.x*5+p.y*4)+.4*cos(p.z*8+p.x*2));v.co*=fac
 o.scale=sc;o.rotation_euler.y=orient;o.data.materials.append(m)
 for p in o.data.polygons:p.use_smooth=True
 return o
def curve(n,points,r,m):
 c=bpy.data.curves.new(n,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3
 s=c.splines.new('POLY');s.points.add(len(points)-1)
 for p,co in zip(s.points,points):p.co=(*co,1)
 o=bpy.data.objects.new(n,c);bpy.context.collection.objects.link(o);o.data.materials.append(m)
 return o
def sph(r,t,p):return (r*sin(t)*cos(p),r*sin(t)*sin(p),r*cos(t))
def wedge(name,ri,ro,t0,t1,p0,p1,material):
 # Closed curved epithelial wedge, separate radial walls and apical/basal surfaces.
 v=[];f=[];nt=4;np=5
 for r in (ri,ro):
  for i in range(nt+1):
   for j in range(np+1):
    t=t0+(t1-t0)*i/nt;p=p0+(p1-p0)*j/np
    v.append(sph(r,t,p))
 N=(nt+1)*(np+1)
 def z(k,i,j):return k*N+i*(np+1)+j
 for i in range(nt):
  for j in range(np):
   f.extend([(z(0,i,j),z(0,i,j+1),z(0,i+1,j+1),z(0,i+1,j)),(z(1,i,j),z(1,i+1,j),z(1,i+1,j+1),z(1,i,j+1))])
 for i in range(nt):
  f.extend([(z(0,i,0),z(0,i+1,0),z(1,i+1,0),z(1,i,0)),(z(0,i,np),z(1,i,np),z(1,i+1,np),z(0,i+1,np))])
 for j in range(np):
  f.extend([(z(0,0,j),z(1,0,j),z(1,0,j+1),z(0,0,j+1)),(z(0,nt,j),z(0,nt,j+1),z(1,nt,j+1),z(1,nt,j))])
 o=mesh(name,v,f,material);b=o.modifiers.new('Rounded biological interfaces','BEVEL');b.width=.018;b.segments=2
 return o
def halflumen(name,r,m):
 v=[];f=[];nt=36;np=32
 for i in range(nt+1):
  for j in range(np+1):v.append(sph(r,pi*i/nt,pi*j/np))
 for i in range(nt):
  for j in range(np):
   a=i*(np+1)+j;f.append((a,a+1,a+np+2,a+np+1))
 ring=[i*(np+1) for i in range(nt+1)]+[i*(np+1)+np for i in range(nt-1,0,-1)];f.append(tuple(reversed(ring)))
 o=mesh(name,v,f,m);o.data.polygons[-1].use_smooth=False
 return o
def ring_stage(ri,ro,bands,name,regular,fill):
 gap=.013
 for i in range(bands):
  t0=pi*i/bands;t1=pi*(i+1)/bands;tm=(t0+t1)/2;n=max(2,round(bands*sin(tm)))
  for j in range(n):
   p0=pi*j/n;p1=pi*(j+1)/n
   wedge(name+' %02d.%02d'%(i,j),ri,ro,max(.012,t0+gap),min(pi-.012,t1-gap),p0+(gap if j else 0),p1-(gap if j<n-1 else 0),random.choice(polar))
   if j in (0,n-1):
    pos=sph((ri+ro)/2,tm,0 if j==0 else pi)
    ellipsoid('Exposed nucleus | %02d.%02d'%(i,j),(pos[0],-.016,pos[2]),(.13,.06,.16),nuc,orient=tm-pi/2)
 halflumen('Extracellular compartment cutaway',max(ri-.035,.05),fill)
 if regular:curve('Thin basal boundary',[sph(ro+.035,2*pi*i/128,0) for i in range(129)],.035,lamina)
def setup(scene):
 world=bpy.data.worlds.new('HistoLab neutral studio');scene.world=world;world.use_nodes=True
 bg=world.node_tree.nodes['Background'];bg.inputs[0].default_value=(.10,.18,.24,1);bg.inputs[1].default_value=.63
 for label,loc,power,size,col in [('Key',(-4,-6,7),1050,6,(.85,.94,1)),('Fill',(5,-4,3),680,5,(1,.88,.79)),('Rim',(0,5,7),1350,5,(.6,.83,1))]:
  bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.name=label;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=col;o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
 bpy.ops.object.camera_add(location=(3.15,-10.2,4.8));o=bpy.context.object;o.name='Teaching cutaway camera';o.rotation_euler=(Vector((0,0,0))-o.location).to_track_quat('-Z','Y').to_euler();o.data.type='ORTHO';o.data.ortho_scale=6.7;scene.camera=o
 scene.render.engine='CYCLES';scene.cycles.samples=64;scene.cycles.use_denoising=False;scene.cycles.max_bounces=4;scene.cycles.diffuse_bounces=2;scene.cycles.glossy_bounces=2
 scene.render.resolution_x=960;scene.render.resolution_y=640;scene.render.resolution_percentage=100;scene.render.image_settings.file_format='JPEG';scene.render.image_settings.quality=89
 scene.view_settings.view_transform='AgX'
def create(k):
 if k==0:
  # Dense irregular epithelial clusters in several depth planes, not an empty shell.
  for z in [-1.22,-.48,.30,1.0]:
   for y in [.01,.71,1.37]:
    for x in [-1.50,-.77,0,.77,1.50]:
     if (abs(x)*.84+abs(z)*.9+y*.29)>2.10:continue
     dx,dy,dz=[random.uniform(-.10,.10) for _ in range(3)]
     pos=(x+dx,y+dy,z+dz);sc=(.43+random.random()*.05,.40+random.random()*.08,.40+random.random()*.07)
     if y==.01:
      cut=halflumen('Sectioned epithelial precursor',1,random.choice(cells));cut.location=pos;cut.scale=sc
      for v in cut.data.vertices:
       p=v.co;factor=1+.045*sin(p.x*6+p.z*7);p.x*=factor;p.z*=factor
      ellipsoid('Exposed precursor nucleus',(pos[0],pos[1]-.035,pos[2]),(.15,.065,.18),nuc,.02,random.uniform(-.8,.8))
     else:ellipsoid('Unpolarized epithelial precursor',pos,sc,random.choice(cells),.095)
  # Surrounding small irregular cell cluster to indicate a cord-like context.
  for x,z in [(-1.94,-.48),(-1.97,.24),(1.90,-.64),(1.89,.22)]:
   ellipsoid('Adjacent epithelial cluster',(x,.65,z),(.45,.52,.39),random.choice(cells),.07)
 elif k==1:
  # Hypothetical central extracellular cleft and changing cell arrangement.
  ring_stage(.42,1.41,7,'Transitional epithelial cell',False,cleft)
  for x,z in [(-1.72,-.69),(-1.65,.12),(-1.3,.95),(1.65,-.58),(1.67,.16),(1.34,.98),(-.68,-1.52),(.35,-1.61)]:
   ellipsoid('Adjacent precursor in stromal context',(x,.58,z),(.40,.46,.42),random.choice(cells),.07)
 elif k==2:
  ring_stage(1.26,1.98,11,'Polarized thyrocyte',True,colloid)
  for side in (-1,1):
   curve('Adjacent vascular relationship | illustrative',[(side*2.34*cos(a),.5+.1*cos(2*a),2.34*sin(a)) for a in [(-.77+i*1.54/40) for i in range(41)]],.105,vessel)
def staged_scene(k,n):
 if k==0:
  scene=bpy.context.scene
  bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 else:
  scene=bpy.data.scenes.new(n)
  bpy.context.window.scene=scene
 scene.name=n
 create(k);setup(scene)
 scene.render.filepath=os.path.join(out,['pre-colloid.jpg','cleft.jpg','colloid.jpg'][k]);bpy.ops.render.render(write_still=True)
for k,n in enumerate(['01 | Pre-colloid epithelial precursors','02 | Extracellular cleft · conceptual','03 | Nascent colloid-containing follicle']):staged_scene(k,n)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'folliculogenesis.blend'))
