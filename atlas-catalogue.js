// Registry: module IDs and routes are stable. Planned entries are not lessons.
import {epithelium} from './modules/epithelium.js';
import {glandularEpithelium} from './modules/glandular-epithelium.js';
import {epithelialUltrastructure} from './modules/epithelial-ultrastructure.js';
import {connectiveTissue} from './modules/connective-tissue.js';
import {cartilage} from './modules/cartilage.js';
import {bone} from './modules/bone.js';
import {muscle} from './modules/muscle.js';
import {nervous} from './modules/nervous.js';
import {skin} from './modules/skin.js';
import {stomach} from './modules/stomach.js';
import {esophagus} from './modules/esophagus.js';
import {oral} from './modules/oral.js';
import {smallIntestine} from './modules/small-intestine.js';
import {largeIntestine} from './modules/large-intestine.js';
import {salivary} from './modules/salivary.js';
import {hepatic} from './modules/liver.js';
import {pancreatic} from './modules/pancreas.js';
import {airways} from './modules/airways.js';
import {alveolar} from './modules/alveoli.js';
import {vessels} from './modules/vessels.js';
import {microvascular} from './modules/microcirculation.js';
import {heart} from './modules/heart.js';
import {blood} from './modules/blood.js';
import {marrow} from './modules/marrow.js';
import {lymphNode} from './modules/lymph-node.js';
import {spleen} from './modules/spleen.js';
import {thymus} from './modules/thymus.js';
import {malt} from './modules/malt.js';
import {kidney} from './modules/kidney.js';
import {glomerulus} from './modules/glomerulus.js';
import {nephron} from './modules/nephron.js';
import {urinaryTract} from './modules/urinary-tract.js';
import {testis} from './modules/testis.js';
import {maleDucts} from './modules/male-ducts.js';
import {maleGlands} from './modules/male-glands.js';
import {ovary} from './modules/ovary.js';
import {ovarianCycle} from './modules/ovarian-cycle.js';
import {uterineTube} from './modules/uterine-tube.js';
import {uterus} from './modules/uterus.js';
import {cervixVagina} from './modules/cervix-vagina.js';
import {placenta} from './modules/placenta.js';
import {fetalMembranes} from './modules/fetal-membranes.js';
import {mammary} from './modules/mammary.js';
import {pituitary} from './modules/pituitary.js';
import {adrenal} from './modules/adrenal.js';
import {parathyroid} from './modules/parathyroid.js';
import {pineal} from './modules/pineal.js';
import {retina} from './modules/retina.js';
import {anteriorEye} from './modules/anterior-eye.js';
import {lensCiliary} from './modules/lens-ciliary.js';
import {cochlea} from './modules/cochlea.js';
import {vestibular} from './modules/vestibular.js';
import {olfactory} from './modules/olfactory.js';
import {taste} from './modules/taste.js';
import {middleEar} from './modules/middle-ear.js';
import {tooth} from './modules/tooth.js';
import {odontogenesis} from './modules/odontogenesis.js';
import {cerebellum} from './modules/cerebellum.js';
import {cortex} from './modules/cortex.js';
import {hippocampus} from './modules/hippocampus.js';
import {spinalCord} from './modules/spinal-cord.js';
import {cnsInterfaces} from './modules/cns-interfaces.js';
import {brainstem} from './modules/brainstem.js';
import {peripheralNerve} from './modules/peripheral-nerve.js';
import {deepNuclei} from './modules/deep-nuclei.js';
import {hairNail} from './modules/hair-nail.js';
import {synovialJoint} from './modules/synovial-joint.js';
import {larynx} from './modules/larynx.js';
import {disc} from './modules/disc.js';
import {nasal} from './modules/nasal.js';
import {skinGlands} from './modules/skin-glands.js';
import {lymphatics} from './modules/lymphatics.js';
import {tendon} from './modules/tendon.js';
import {islets} from './modules/islets.js';
import {hepaticNiche} from './modules/hepatic-niche.js';
import {cutaneousSensory} from './modules/cutaneous-sensory.js';
import {marrowNiche} from './modules/marrow-niche.js';
import {dentalNiche} from './modules/dental-niche.js';
import {testicularNiche} from './modules/testicular-niche.js';
export const atlasModules=[epithelium,glandularEpithelium,epithelialUltrastructure,connectiveTissue,cartilage,bone,muscle,nervous,skin,stomach,esophagus,oral,smallIntestine,largeIntestine,salivary,hepatic,pancreatic,airways,alveolar,vessels,microvascular,heart,blood,marrow,lymphNode,spleen,thymus,malt,kidney,glomerulus,nephron,urinaryTract,testis,maleDucts,maleGlands,ovary,ovarianCycle,uterineTube,uterus,cervixVagina,placenta,fetalMembranes,mammary,pituitary,adrenal,parathyroid,pineal,retina,anteriorEye,lensCiliary,cochlea,vestibular,olfactory,taste,middleEar,tooth,odontogenesis,cerebellum,cortex,hippocampus,spinalCord,cnsInterfaces,brainstem,peripheralNerve,deepNuclei,hairNail,synovialJoint,larynx,disc,nasal,skinGlands,islets,tendon,lymphatics,hepaticNiche,cutaneousSensory,marrowNiche,dentalNiche,testicularNiche];
export const atlasSections=[
 {title:'Basic tissues',description:'Start with the four tissue families that build every organ.',items:[
  {id:'epithelium',title:'Epithelium',status:'available',desc:'Three units · lining, glands and ultrastructure',href:'#atlas/epithelium'},
  {id:'connective',title:'Connective tissue',status:'available',desc:'Three units · matrix, adipose, cartilage and bone',href:'#atlas/connective'},
  {id:'muscle',title:'Muscle tissue',status:'available',desc:'One unit · skeletal, cardiac and smooth muscle',href:'#atlas/muscle'},
  {id:'nervous',title:'Nervous tissue',status:'available',desc:'Nine units · neural microarchitecture, barriers and peripheral nerve',href:'#atlas/nervous'}]},
 {title:'Endocrine system',description:'The original complete teaching prototype remains accessible.',items:[
  {id:'thyroid',title:'Thyroid gland',status:'available',desc:'Complete first module · established learning studio',href:'#learn'},
  {id:'endocrine-pituitary',title:'Pituitary gland',status:'available',desc:'One unit · cell lineages, neural lobe and portal circulation',href:'#atlas/endocrine-pituitary'},
  {id:'endocrine-adrenal',title:'Adrenal gland',status:'available',desc:'One unit · zonation, steroidogenesis and chromaffin cells',href:'#atlas/endocrine-adrenal'},
  {id:'endocrine-parathyroid',title:'Parathyroid gland',status:'available',desc:'One unit · cell types, mineral feedback, ectopy and clinical diagnosis',href:'#atlas/endocrine-parathyroid'},
  {id:'endocrine-islets',title:'Pancreatic islet microenvironment',status:'available',desc:'One unit · human endocrine architecture, matrix, cell polarity and diabetes',href:'#atlas/endocrine-islets'},
  {id:'endocrine-pineal',title:'Pineal gland',status:'available',desc:'One unit · cellular architecture, concretions, circadian physiology and differential',href:'#atlas/endocrine-pineal'}]},
 {title:'Organ-system atlas',description:'Explore normal tissue architecture organ by organ.',items:[
  {id:'musculoskeletal-joint',title:'Synovial joints and entheses',status:'available',desc:'Joint capsule, synovium, meniscus and attachments',href:'#atlas/musculoskeletal-joint'},
  {id:'musculoskeletal-tendon',title:'Tendon and myotendinous junction',status:'available',desc:'Fascicles, junctional folds, stromal cell states and clinical interfaces',href:'#atlas/musculoskeletal-tendon'},
  {id:'musculoskeletal-disc',title:'Intervertebral disc',status:'available',desc:'Annular lamellae, nucleus, cartilage endplates and degeneration',href:'#atlas/musculoskeletal-disc'},
  {id:'integument',title:'Integumentary system',status:'available',desc:'Four units · skin, appendages, glands and sensory corpuscles',href:'#atlas/integument'},
  {id:'cardiovascular',title:'Cardiovascular',status:'available',desc:'Four units · vascular walls, microcirculation, heart and lymphatics',href:'#atlas/cardiovascular-vessels'},
  {id:'blood-immune',title:'Blood & lymphoid organs',status:'available',desc:'Six units · blood, marrow, lymph node, spleen, thymus and MALT',href:'#atlas/blood-erythrocytes-granulocytes'},
  {id:'respiratory',title:'Respiratory',status:'available',desc:'Four units · nasal mucosa, airways, alveoli and vocal fold',href:'#atlas/respiratory-airways'},
  {id:'digestive',title:'Digestive tract',status:'available',desc:'Five units · oral cavity, esophagus, stomach, small and large intestine',href:'#atlas/digestive-stomach'},
  {id:'accessory-digestive',title:'Digestive glands',status:'available',desc:'Four units · salivary, hepatobiliary, pancreas and hepatic niche',href:'#atlas/digestive-salivary'},
  {id:'urinary',title:'Urinary',status:'available',desc:'Four units · renal architecture, filtration, tubules and urinary outflow',href:'#atlas/urinary-kidney'},
  {id:'male',title:'Male reproductive',status:'available',desc:'Four units · testis, somatic niches, excurrent ducts and accessory glands',href:'#atlas/male-testis'},
  {id:'female',title:'Female reproductive',status:'available',desc:'Eight units · ovaries, luteal cycle, tube, uterus, cervix/vagina, placenta, fetal membranes and mammary gland',href:'#atlas/female-ovary'},
  {id:'sensory',title:'Special senses',status:'available',desc:'Six units · retina, anterior eye, lens, cochlea, vestibule and olfaction',href:'#atlas/sensory-retina'}]}
];
export function findAtlasModule(id){return atlasModules.find(m=>m.id===id)}
