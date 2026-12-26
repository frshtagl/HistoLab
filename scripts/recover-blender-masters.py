"""Regenerate portable masters from the six existing teaching builders, without overwriting files.
Run Python 3.10+ outside Blender: python scripts/recover-blender-masters.py /new/output/dir
Requires Blender 4.3.2 (tested) on PATH. Render assets are not touched.
"""
import argparse, json, pathlib, re, subprocess, tempfile
ROOT=pathlib.Path(__file__).resolve().parent
BUILDERS={
 'follicle':('thyroid-follicle.blend',1),
 'parathyroid':('parathyroid.blend',1),
 'folliculogenesis':('folliculogenesis.blend',3),
 'tg-retention':('tg-secretory-pathway.blend',2),
 'vascular-walls':('vascular-wall-cutaways.blend',3),
 'endometrial-network':('endometrial-gland-network.blend',3),
}
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('output', type=pathlib.Path)
parser.add_argument('--blender', default='blender')
parser.add_argument('--verify-only', action='store_true')
args=parser.parse_args()
out=args.output.resolve();out.mkdir(parents=True,exist_ok=True)
if not args.verify_only and any((out/f).exists() for f,_ in BUILDERS.values()):
    raise SystemExit('Refusing to overwrite existing masters; choose a fresh folder.')
reportfile=out/'recovery-report.json'
if reportfile.exists(): raise SystemExit('Refusing to overwrite existing report.')
def run(*args2):
    r=subprocess.run([args.blender,'-b','-t','4',*map(str,args2)],text=True,stdout=subprocess.PIPE,stderr=subprocess.STDOUT)
    if r.returncode: raise RuntimeError(r.stdout)
    return r.stdout
reports=[]
with tempfile.TemporaryDirectory(prefix='histolab-recover-') as temporary:
    for name,(filename,expected) in BUILDERS.items():
        master=out/filename
        if not args.verify_only:
            code=(ROOT/f'render-{name}.py').read_text()
            if name=='follicle': code=code[:code.index("if mode=='still':")]
            code=re.sub(r'bpy\.ops\.render\.render\([^\n]*?\)', 'None', code)
            code=re.sub(r"(bpy\.ops\.wm\.save_as_mainfile\(filepath=os\.path\.join\(out,'[^']+'\))\)",r'\1,compress=True)',code)
            builder=pathlib.Path(temporary)/f'render-{name}.py';builder.write_text(code)
            print(run('--python-exit-code','1','--python',builder,'--',out),flush=True)
        result=run(master,'--python-exit-code','1','--python',ROOT/'validate-recovered-master.py')
        record=json.loads(next(l.split(' ',1)[1] for l in result.splitlines() if l.startswith('HISTOLAB_MASTER_REPORT ')))
        assert len(record['scenes'])==expected,(name,record)
        if name=='follicle': assert any(s['animated_objects'] for s in record['scenes'])
        print(filename,expected,'scenes verified',flush=True)
        reports.append(record)
reportfile.write_text(json.dumps(reports,indent=2)+'\n')
