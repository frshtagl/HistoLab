// Compare existing, reviewed original schematics with the corresponding identification points.
const presets=[
 ['Gastric region · fundus vs pylorus','digestive-stomach/fundus','digestive-stomach/pylorus','Contrast straight oxyntic glands and relatively shallow pits with deep pits and pyloric gland profiles.'],
 ['Gastric entry · cardia vs fundus','digestive-stomach/cardia','digestive-stomach/fundus','Compare cardiac-type glands near the entry and oxyntic gland architecture.'],
 ['Small intestine · duodenum vs ileum','digestive-small-intestine/duodenum','digestive-small-intestine/ileum','Compare submucosal Brunner glands with grouped lymphoid follicles.'],
 ['Colon vs appendix','digestive-large-intestine/colon','digestive-large-intestine/appendix','Contrast the mucosal crypt field with lymphoid-rich appendiceal wall.'],
 ['Parotid vs sublingual','digestive-salivary/parotid','digestive-salivary/sublingual','Compare serous-predominant and mucous-predominant secretory endpieces.'],
 ['Pancreas vs parotid','digestive-pancreas/lobule','digestive-salivary/parotid','Seek pale endocrine islets and compare duct architecture; serous acini alone are not sufficient.'],
 ['Bronchus vs bronchiole','respiratory-airways/bronchus','respiratory-airways/bronchiole','Identify cartilage plates and glands versus their absence in the bronchiolar wall.'],
 ['Elastic vs muscular artery','cardiovascular-vessels/elastic','cardiovascular-vessels/muscular','Compare multiple medial elastic lamellae with smooth-muscle-dominant media.'],
 ['Lymph node vs spleen','blood-lymph-node/architecture','blood-spleen/architecture','Contrast cortex–medulla organization and trabeculae with red/white pulp.'],
 ['Thymus vs lymph node','blood-thymus/lobules','blood-lymph-node/architecture','Seek lobulated thymic cortex/medulla versus lymphoid follicular architecture.'],
 ['Proximal vs distal nephron','urinary-nephron/pct','urinary-nephron/dct','Inspect brush border and lumen; the distal reference is a comparison diagram.'],
 ['Ureter vs vas deferens','urinary-tract/ureter','male-ducts/vas','Both may have folded lumina; compare urothelium and muscular wall with vas deferens lining and muscle.'],
 ['Primordial vs primary follicle','female-ovary/primordial','female-ovary/primary','Contrast flattened follicular cells with a cuboidal granulosa layer.'],
 ['Preantral vs antral follicle','female-ovary/multilayer','female-ovary/early-antral','Look for fluid spaces appearing within granulosa.'],
 ['Thick vs thin skin','integument/thick','integument/thin','Compare the keratinized surface and the presence or absence of pilosebaceous appendages.'],
 ['Eccrine duct vs apocrine coil','integument-glands/duct','integument-glands/apocrine','Compare a narrow ductal lumen and dark bilayer with a broad secretory profile.'],
 ['Hyaline vs elastic cartilage','connective-cartilage/hyaline','connective-cartilage/elastic','Compare the glassy matrix with visible elastic fiber networks in appropriate preparations.'],
 ['Dense regular vs irregular CT','connective/regular','connective/irregular','Compare the dominant parallel collagen orientation with multidirectional bundles.'],
 ['Skeletal vs cardiac muscle','muscle/skeletal-long','muscle/cardiac-long','Compare long parallel skeletal fibers with branching cardiac cells and intercalated discs.'],
 ['Human islet health and amyloid','endocrine-islets/folds','endocrine-islets/amyloid','Compare explanatory endocrine architecture with a conceptual extracellular deposit. The diagrams are not diagnostic specimens.']
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function buildComparisonIndex(modules){const map=new Map();for(const m of modules)for(const p of m.patterns)map.set(m.id+'/'+p.id,{id:m.id+'/'+p.id,module:m,pattern:p});return map}
export function comparisonPresets(index){return presets.filter(([,a,b])=>index.has(a)&&index.has(b)).map(([title,a,b,focus])=>({title,a,b,focus}))}
export function resolveComparison(index,a,b){
 const all=[...index.keys()];if(all.length<2)throw Error('Need two stations');
 const fallback=comparisonPresets(index)[0];a=index.has(a)?a:fallback?.a||all[0];
 if(!index.has(b)||a===b){const same=all.find(k=>k!==a&&k.split('/')[0]===a.split('/')[0]);b=same||all.find(k=>k!==a)}
 return [index.get(a),index.get(b)];
}
export function comparisonHash(a,b){return '#atlas/compare/'+a.id+'/'+b.id}
export function comparisonNotes(a,b,focus=''){
 return ['HistoLab | Comparison worksheet','Original explanatory schematics, not measured histology.',focus?'Compare: '+focus:'',...[a,b].map(({module:m,pattern:p},i)=>[String.fromCharCode(65+i)+'. '+p.title,'Teaching unit: '+m.title,'Typical sites: '+p.sites,'Identification points:',...p.points.map(x=>'• '+x),'Interpretation trap: '+p.trap,'Specimen or source: '+p.specimen,p.url].join('\n'))].filter(Boolean).join('\n\n');
}
export function renderAtlasCompare(page,modules,parts=[],setDispose=()=>{}){
 const index=buildComparisonIndex(modules),pairPresets=comparisonPresets(index);
 let a,b;
 if(parts.length===4)[a,b]=resolveComparison(index,parts.slice(0,2).join('/'),parts.slice(2).join('/'));
 else if(parts.length===2)[a,b]=resolveComparison(index,parts.join('/'));
 else [a,b]=resolveComparison(index,pairPresets[0]?.a,pairPresets[0]?.b);
 const $=id=>page.querySelector('#'+id);
 let expanded='both',noteURL=null;
 const revoke=()=>{if(noteURL){URL.revokeObjectURL(noteURL);noteURL=null}};setDispose(revoke);
 const options=(list,value)=>list.map(([id,title])=>'<option value="'+esc(id)+'" '+(id===value?'selected':'')+'>'+esc(title)+'</option>').join('');
 const moduleOptions=modules.map(m=>[m.id,m.title]),patternOptions=m=>m.patterns.map(p=>[p.id,p.title]);
 const presetOf=()=>pairPresets.find(p=>p.a===a.id&&p.b===b.id)||pairPresets.find(p=>p.b===a.id&&p.a===b.id);
 const selectors=(side,x)=>'<div class="compare-picker"><span class="pill">'+side+'</span><label>Teaching unit '+side+'<select id="compare'+side+'Module">'+options(moduleOptions,x.module.id)+'</select></label><label>Station '+side+'<select id="compare'+side+'Pattern">'+options(patternOptions(x.module),x.pattern.id)+'</select></label></div>';
 const card=(side,x)=>'<article class="card compare-panel" id="comparePanel'+side+'"><div class="row"><span class="pill">STATION '+side+'</span><span class="muted">'+esc(x.pattern.tag)+'</span></div><h2>'+esc(x.pattern.title)+'</h2><div class="compare-art" role="group" aria-label="Illustration '+side+'">'+x.module.graphic(x.pattern.id)+'</div><p class="muted compare-caption">'+esc(x.module.graphicCaption)+'</p><details '+(expanded==='both'||expanded===side?'open':'')+'><summary>Identification points and interpretation</summary><p><strong>Typical sites:</strong> '+esc(x.pattern.sites)+'</p><ul>'+x.pattern.points.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul><div class="feedback"><strong>Interpretation trap</strong><p>'+esc(x.pattern.trap)+'</p></div><div class="row"><a href="#atlas/'+esc(x.id)+'">Open full lesson →</a><a href="'+esc(x.pattern.url)+'" target="_blank" rel="noopener">'+esc(x.pattern.specimen)+' ↗</a></div></details></article>';
 function draw(updateURL=false){
  const pre=presetOf();revoke();noteURL=URL.createObjectURL(new Blob([comparisonNotes(a,b,pre?.focus)],{type:'text/plain;charset=utf-8'}));if(updateURL)history.replaceState(null,'',comparisonHash(a,b));
  page.innerHTML='<a class="back-link" href="#atlas">← Atlas catalogue</a><div class="eyebrow">COMPARATIVE HISTOLOGY LAB</div><h1>Spot the difference.</h1><p class="lead">Compare any two illustrated tissue stations. Original teaching schematics are not measured or identically scaled micrographs. <a href="#atlas/micrographs">Try real gastric H&E →</a> · <a href="#atlas/micrographs/intestine">Small intestinal microscopy →</a></p><section class="card compare-controls"><div class="row"><span class="pill">'+index.size+' STATIONS AVAILABLE</span><span class="muted">Two independent selectors</span></div><label>Curated practical differential<select id="comparePreset"><option value="">Custom comparison</option>'+options(pairPresets.map((p,i)=>[String(i),p.title]),pre?String(pairPresets.indexOf(pre)):'')+'</select></label><div class="compare-select-grid">'+selectors('A',a)+selectors('B',b)+'</div><div class="row compare-actions"><button id="compareSwap">Swap A ↔ B</button><button id="compareHide">'+(expanded==='none'?'Show ID notes':'Hide ID notes')+'</button><a class="primary-link" id="compareDownload" href="'+esc(noteURL)+'" download="HistoLab-comparison-'+esc(a.pattern.id)+'-vs-'+esc(b.pattern.id)+'.txt">Download comparison notes ↓</a></div></section>'+(pre?'<section class="card section compare-focus"><span class="eyebrow">WHAT TO COMPARE</span><p>'+esc(pre.focus)+'</p></section>':'')+'<div class="compare-grid section">'+card('A',a)+card('B',b)+'</div>';
  const choose=(side,moduleChanged=false)=>{let m=$('compare'+side+'Module').value,p=moduleChanged?modules.find(x=>x.id===m).patterns[0].id:$('compare'+side+'Pattern').value;if(!index.has(m+'/'+p))p=modules.find(x=>x.id===m).patterns[0].id;let id=m+'/'+p;if(side==='A')[a,b]=resolveComparison(index,id,b.id);else {let resolved=resolveComparison(index,id,a.id);[b,a]=resolved}draw(true)};
  for(const side of ['A','B']){$('compare'+side+'Module').onchange=()=>choose(side,true);$('compare'+side+'Pattern').onchange=()=>choose(side)}
  $('comparePreset').onchange=()=>{if($('comparePreset').value==='')return;const p=pairPresets[Number($('comparePreset').value)];if(p){[a,b]=resolveComparison(index,p.a,p.b);draw(true)}};
  $('compareSwap').onclick=()=>{[a,b]=[b,a];draw(true)};
  $('compareHide').onclick=()=>{expanded=expanded==='none'?'both':'none';for(const d of page.querySelectorAll('.compare-panel details'))d.open=expanded==='both';$('compareHide').textContent=expanded==='none'?'Show ID notes':'Hide ID notes'};

 }
 draw();
}
