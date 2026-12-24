"""Original schematic adult parathyroid tissue, not a measured human specimen.
blender -b -t 8 --python scripts/render-parathyroid.py -- OUTPUT_DIR
"""
import bpy, math, random, os, sys, json
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from math import sin, cos, pi
out=sys.argv[sys.argv.index('--')+1]; os.makedirs(out,exist_ok=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
s=bpy.context.scene; random.seed(431)
def mat(name,c,rough=.45):
    m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=rough
    return m
chief=[mat('Chief cell cytoplasm '+str(i),(.48+i*.025,.69+i*.02,.79+i*.018)) for i in range(4)]
oxy=mat('Oxyphil cytoplasm | acidophilic coral',(.89,.32,.25))
nuc=mat('Nucleus | violet',(.19,.07,.28))
fat=mat('Adipocyte | lipid',(.96,.85,.54),.3)
rim=mat('Adipocyte | thin cytoplasmic rim',(.79,.64,.33))
vessel=mat('Capillary | blood-containing vascular space',(.58,.045,.08),.38)
matrix=mat('Connective stroma',(.49,.61,.67))
def sphere(name,loc,scales,material,seg=24):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=12,location=loc)
    ob=bpy.context.object;ob.name=name;ob.scale=scales;ob.data.materials.append(material)
    for p in ob.data.polygons:p.use_smooth=True
    return ob
def curve(name,pts,r,m):
    c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=4
    sp=c.splines.new('POLY');sp.points.add(len(pts)-1)
    for p,co in zip(sp.points,pts):p.co=(*co,1)
    ob=bpy.data.objects.new(name,c);bpy.context.collection.objects.link(ob);ob.data.materials.append(m);return ob
def rounded_base():
    bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,-.43));o=bpy.context.object;o.name='Stromal substrate | schematic cut tissue block';o.dimensions=(6.5,4.4,.72);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(matrix);b=o.modifiers.new('Rounded tissue boundary','BEVEL');b.width=.20;b.segments=5
rounded_base()
# Three gently curving solid cell cords, with irregularly offset cells in two rows.
# No central follicles. Blood channels run in inter-cord spaces.
fat_sites=[(-2.45,-1.55),(.60,1.52),(2.45,-.25)]
markers={}
def omitted(x,y):
    return any((x-a)**2+(y-b)**2<.60**2 for a,b in fat_sites)
for row in range(3):
    cy=-1.35+row*1.31
    for column in range(11):
        x=-2.70+column*.53+random.uniform(-.095,.095)
        for band in (-1,1):
            y=cy+.27*band+.20*sin(x*1.5+row*.45)+random.uniform(-.085,.085)
            if omitted(x,y): continue
            isoxy=(row==1 and 5<=column<=7 and band==1) or (row==1 and column==6 and band==-1)
            r=(.315 if isoxy else .280)*random.uniform(.93,1.07)
            z=.15+random.uniform(-.035,.055)
            name=('Oxyphil cell' if isoxy else 'Chief cell')+' | cord '+str(row+1)+' | '+str(column+1)+' '+str(band)
            o=sphere(name,(x,y,z),(r*(1+random.uniform(-.04,.04)),r*.94,r*.98),oxy if isoxy else random.choice(chief))
            # Exposed cell-profile nuclei are shown on superficial face by design.
            sphere(name+' | displayed nuclear profile',(x+.03,y-.018,z+r*.78),(r*.43,r*.40,r*.24),nuc,16)
            if row==0 and column==3 and band==-1:markers['chief']=(x,y,z+r)
            if row==1 and column==6 and band==1:markers['oxyphil']=(x,y,z+r)
for i,(x,y) in enumerate(fat_sites):
    sphere('Adipocyte '+str(i+1)+' | thin cytoplasm',(x,y,.23),(.57,.55,.50),rim)
    sphere('Adipocyte '+str(i+1)+' | single lipid compartment',(x,y,.27),(.535,.515,.485),fat)
    sphere('Adipocyte '+str(i+1)+' | peripheral nucleus',(x-.36,y-.20,.56),(.14,.10,.09),nuc,16)
    if i==0:markers['adipocyte']=(x,y,.72)
for j in range(2):
    cy=-.71+j*1.31
    pts=[(-3.05+i*6.10/100,cy+.20*sin((-3.05+i*6.10/100)*1.5+j*.45+.2),.03) for i in range(101)]
    curve('Intercord capillary '+str(j+1),pts,.10,vessel)
    if j==0:markers['capillary']=(pts[40][0],pts[40][1],.12)
curve('Capillary | interconnecting branch',[(2.86,-.85,.05),(3.05,-.57,.07),(3.08,-.18,.05),(2.98,.18,.05),(2.85,.63,.05)],.075,vessel)
# Frame the whole structure like a small clinical teaching maquette.
world=bpy.data.worlds.new('Blue neutral studio');s.world=world;world.use_nodes=True;world.node_tree.nodes['Background'].inputs[0].default_value=(.10,.15,.20,1);world.node_tree.nodes['Background'].inputs[1].default_value=.64
def area(name,loc,power,size,color):
    bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.name=name;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=color;o.rotation_euler=(Vector((0,0,0))-o.location).to_track_quat('-Z','Y').to_euler()
area('Key',(-5,-5,8),1200,7,(.9,.96,1));area('Warm fill',(5,-3,5),650,5,(1,.86,.76));area('Rim',(1,6,6),1000,4,(.69,.87,1))
bpy.ops.object.camera_add(location=(5,-8,11));cam=bpy.context.object;cam.name='Teaching camera | parathyroid cords';cam.data.type='ORTHO';cam.data.ortho_scale=8.65;cam.rotation_euler=(Vector((0,0,.06))-cam.location).to_track_quat('-Z','Y').to_euler();s.camera=cam
s.render.engine='CYCLES';s.cycles.samples=96;s.cycles.use_denoising=False;s.cycles.max_bounces=4;s.render.resolution_x=960;s.render.resolution_y=640;s.render.resolution_percentage=100;s.view_settings.view_transform='AgX'
s['teaching_note']='Original schematic. Colored cells, exposed nuclear profiles and enlarged vascular spaces are didactic; no quantitative cell sizes or fat proportion. Typical parathyroid has solid cords and clusters, unlike thyroid follicles.'
bpy.context.view_layer.update()
coords={}
for k,v in markers.items():
    p=world_to_camera_view(s,cam,Vector(v));coords[k]=[round(p.x*100,1),round((1-p.y)*100,1)]
with open(os.path.join(out,'markers.json'),'w') as f:json.dump(coords,f)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'parathyroid.blend'))
s.render.image_settings.file_format='PNG';s.render.filepath=os.path.join(out,'still.png');bpy.ops.render.render(write_still=True)
