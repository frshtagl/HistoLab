"""Original lymphatic cutaways; schematic, not measured anatomy.
Blender 3.6+ compatible geometry, render tested in Blender 4.3.
blender -b -t 8 --python scripts/render-lymphatic-valves.py -- /output
Human source scope: PMID 41186588 / 11191655 / 29631375;
PMC7219621 describes matrix-core lymphovenous cusps, not all valve shapes.
"""
import bpy, sys, os, math
from mathutils import Vector
from math import sin,cos,pi
out=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else '/tmp/lymphatic-valves'
os.makedirs(out,exist_ok=True)
def material(name,c):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
 bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*c,1);bs.inputs['Roughness'].default_value=.46
 return m
endo=material('Lymphatic endothelium | teal',(.06,.52,.46))
nuc=material('Endothelial nuclei | deep blue teal',(.03,.17,.22))
matrix=material('Extracellular matrix | lavender',(.54,.35,.72))
muscle=material('Lymphatic smooth muscle | rose',(.68,.20,.30))
mnuc=material('Smooth muscle nuclear profiles | plum',(.32,.075,.18))
outer=material('Connective tissue | warm ivory',(.77,.58,.42))
leaf=material('Valve leaflet | translucent-looking mint',(.25,.75,.61))
def mesh(name,verts,faces,mat):
 d=bpy.data.meshes.new(name+' geometry');d.from_pydata(verts,[],faces);d.validate();d.update()
 ob=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(ob);d.materials.append(mat)
 for p in d.polygons:p.use_smooth=True
 return ob
a0=3.5;a1=7.90
def ring(name,x0,x1,r0,r1,mat,profile=None):
 # True annular section shell, including cut faces. X is longitudinal axis.
 n=104;nx=48 if profile else 1
 vs=[];fs=[]
 for i in range(nx+1):
  x=x0+(x1-x0)*i/nx;scale=profile(x) if profile else 1
  for j in range(n+1):
   a=a0+(a1-a0)*j/n
   for r in (r0,r1):vs.append((x,r*scale*cos(a),r*scale*sin(a)))
 def k(i,j,t):return (i*(n+1)+j)*2+t
 for i in range(nx):
  for j in range(n):
   fs.extend([(k(i,j,0),k(i+1,j,0),k(i+1,j+1,0),k(i,j+1,0)),(k(i,j,1),k(i,j+1,1),k(i+1,j+1,1),k(i+1,j,1))])
  for j in (0,n):fs.append((k(i,j,0),k(i,j,1),k(i+1,j,1),k(i+1,j,0)))
 for i in (0,nx):
  for j in range(n):fs.append((k(i,j,0),k(i,j+1,0),k(i,j+1,1),k(i,j,1)))
 return mesh(name,vs,fs,mat)
def ell(name,loc,scale,mat,tilt=0):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=10,location=loc)
 o=bpy.context.object;o.name=name;o.scale=scale;o.rotation_euler[2]=tilt;o.data.materials.append(mat)
 for p in o.data.polygons:p.use_smooth=True
 return o
def curve(name,coords,r,mat):
 d=bpy.data.curves.new(name,'CURVE');d.dimensions='3D';d.bevel_depth=r;d.bevel_resolution=3;d.resolution_u=8
 sp=d.splines.new('BEZIER');sp.bezier_points.add(len(coords)-1)
 for p,c in zip(sp.bezier_points,coords):p.co=c;p.handle_left_type='AUTO';p.handle_right_type='AUTO'
 o=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(o);d.materials.append(mat);return o
def scene_setup(s,loc=(5,-10,7.5),scale=8.1):
 w=bpy.data.worlds.new('Teaching studio');w.use_nodes=True;s.world=w;w.node_tree.nodes['Background'].inputs[0].default_value=(.10,.14,.19,1);w.node_tree.nodes['Background'].inputs[1].default_value=.8
 for n,l,power,size,c in [('Key',(-3,-4,7),1000,5,(.91,.96,1)),('Fill',(4,-3,3),700,4,(1,.90,.79)),('Rim',(0,4,6),1200,5,(.75,.87,1))]:
  bpy.ops.object.light_add(type='AREA',location=l);o=bpy.context.object;o.name=n;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=c;o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
 bpy.ops.object.camera_add(location=loc);o=bpy.context.object;o.name='Orthographic teaching cutaway';o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler();o.data.type='ORTHO';o.data.ortho_scale=scale;s.camera=o
 s.render.engine='CYCLES';s.cycles.samples=64;s.cycles.use_denoising=False;s.cycles.max_bounces=4
 s.render.resolution_x=800;s.render.resolution_y=680;s.render.resolution_percentage=100;s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=90
 try:s.view_settings.view_transform='AgX'
 except:s.view_settings.view_transform='Filmic'
def render(s,file):
 s.render.filepath=os.path.join(out,file);bpy.ops.render.render(write_still=True)
def new_scene(name):
 s=bpy.data.scenes.new(name);bpy.context.window.scene=s;return s
s=bpy.context.scene
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
s.name='01 | Initial lymphatic – blind end and matrix anchors'
# Tapered, closed-end teaching cutaway. The tiny terminal plug joins the shell.
def tip(x):
 return math.sqrt(max(.002,1-((x+1.95)/1.05)**2)) if x<-1.95 else 1+.035*sin(2*x)
ring('Initial lymphatic | thin endothelial shell',-3,2.5,.83,.9,endo,tip)
ell('Blind tip | endothelial closure',(-3,0,0),(.075,.051,.051),endo)
for i,x in enumerate([-2.75,-2.15,-1.3,-.4,.55,1.45,2.2]):
 f=tip(x)
 for j,a in enumerate([3.72,4.50,5.37,6.25,7.15,7.65]):
  ell('Endothelial nuclear profile %02d-%02d'%(i,j),(x,.825*f*cos(a),.825*f*sin(a)),(.17,.040,.060),nuc,a)
for i,x in enumerate([-2.2,-1.35,-.5,.35,1.2,2.05]):
 for j,a in enumerate([3.65,4.4,5.35,6.35,7.35]):
  f=tip(x);r=.9*f
  curve('Anchoring microfibril %02d-%02d'%(i,j),[(x,r*cos(a),r*sin(a)),(x+.13,(r+.24)*cos(a+.05),(r+.24)*sin(a+.05)),(x+.31,(r+.53)*cos(a),(r+.53)*sin(a))],.025,matrix)
for j,a in enumerate([3.65,4.4,5.35,6.35,7.35]):
 points=[(x,(.9*tip(x)+.56)*cos(a+.04*sin(x)),(.9*tip(x)+.56)*sin(a+.04*sin(x))) for x in [-2.0,-1.3,-.6,.1,.8,1.5,2.3]]
 curve('Adjacent elastic fiber %02d'%j,points,.047,matrix)
scene_setup(s,(4,-10,7),7.5)
s['Teaching scope']='Normalized schematic; open wedge exposes endothelial lumen. Matrix anchors enlarged; human junctional phenotypes are heterogeneous.'
render(s,'lymphatic-initial-cutaway.jpg')
s2=new_scene('02 | Collecting vessel – two valve states')
ring('Collector | luminal endothelial layer',-3,3,.82,.89,endo)
ring('Collector | illustrative smooth muscle coat',-3,3,.89,1.12,muscle)
ring('Collector | connective matrix',-3,3,1.12,1.20,outer)
for i,x in enumerate([-2.7,-2.2,-1.7,-1.2,-.7,-.2,.3,.8,1.3,1.8,2.3,2.8]):
 for j,a in enumerate([3.7,4.5,5.5,6.3,7.1,7.7]):
  ell('Collector endothelial nuclei %02d-%02d'%(i,j),(x,.818*cos(a),.818*sin(a)),(.11,.027,.055),nuc,a)
 for j,a in enumerate([a0,a1]):
  ell('Muscle cut-edge nuclear profile %02d-%02d'%(i,j),(x,1.01*cos(a),1.01*sin(a)),(.13,.031,.035),mnuc,a)
def leaflet_coords(x0,side,closed):
 verts=[]
 nv,nu=40,14
 for i in range(nu+1):
  t=i/nu
  for j in range(nv+1):
   v=j/nv;theta=(-pi/2+pi*v)
   z=.817*sin(theta);y=side*.817*cos(theta)
   fy=side*(.022 if closed else .65)*cos(theta)
   fz=z*.985
   # Free edge moves toward the center when closed; stays close to wall open.
   # Both shape states share identical rim attachment and topology.
   bulge=(.045 if closed else .025)*sin(pi*t)*cos(theta)
   verts.append((x0+.86*t*cos(theta)+bulge,(1-t)*y+t*fy,(1-t)*z+t*fz))
 return verts
def add_leaf(x0,side,number,starts_closed):
 verts=leaflet_coords(x0,side,False);faces=[];nv,nu=40,14
 for i in range(nu):
  for j in range(nv):
   a=i*(nv+1)+j;faces.append((a,a+1,a+nv+2,a+nv+1))
 ob=mesh('Valve %d | %s endothelial leaflet'%(number,'far' if side==1 else 'near'),verts,faces,leaf)
 ob.shape_key_add(name='Open | basis');key=ob.shape_key_add(name='Closed | free edges apposed')
 for p,c in zip(key.data,leaflet_coords(x0,side,True)):p.co=c
 solid=ob.modifiers.new('Thin leaflet tissue with matrix core','SOLIDIFY');solid.thickness=.026;solid.offset=0
 for frame,v in [(1,int(starts_closed)),(36,int(starts_closed)),(72,int(not starts_closed)),(108,int(not starts_closed)),(144,int(starts_closed))]:
  key.value=v;key.keyframe_insert(data_path='value',frame=frame)
 return ob
for i,x in enumerate([-1.92,1.10]):
 for side in (-1,1):add_leaf(x,side,i+1,i==0)
s2.frame_start=1;s2.frame_end=144;s2.render.fps=24
scene_setup(s2,(4,-10,7.5),8.0)
s2['Teaching scope']='Conceptual bicuspid leaflet geometry and flow-phase states. Wedge omitted over wall while valve is retained for visibility. Pressure gradients, matrix thickness and timing are not measured.'
s2.timeline_markers.new('Inlet apposed / outlet open',frame=1);s2.timeline_markers.new('Inlet open / outlet apposed',frame=72)
s2.frame_set(1);render(s2,'lymphatic-collector-ejection.jpg')
s2.frame_set(72);render(s2,'lymphatic-collector-filling.jpg')
s2.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'HistoLab-lymphatic-cutaways.blend'),compress=True)
