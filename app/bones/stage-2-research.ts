import type { BoneRecord, BoneSource, ResearchField, BoneLandmark } from "./types";

const S = {
  ear: "s2-middle-ear", earCT: "s2-ossicular-ct", earLig: "s2-ossicular-ligaments", ossiculoplasty: "s2-ossiculoplasty", dislocation: "s2-ossicular-dislocation", stapesSurgery: "s2-stapes-surgery",
  hyoid: "s2-hyoid", swallow: "s2-swallowing", asha: "s2-asha-dysphagia",
  cervical: "s2-cervical", thoracic: "s2-thoracic", lumbar: "s2-lumbar",
  sacral: "s2-sacral", coccyx: "s2-coccyx", vascular: "s2-vertebral-vascular",
  column: "s2-vertebral-column", iliolumbar: "s2-iliolumbar-variation",
} as const;

export const STAGE_2_SOURCES: BoneSource[] = [
 {id:S.ear,title:"Middle Ear Anatomy and Physiology",publisher:"StatPearls / NCBI Bookshelf",url:"https://www.ncbi.nlm.nih.gov/books/NBK482338/",scope:"Ossicular chain, sound transmission, impedance matching and middle-ear muscle attachments."},
 {id:S.earCT,title:"Comprehensive Review of External and Middle Ear Anatomy on Photon-Counting CT",publisher:"PubMed Central",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11630884/",scope:"Ossicular morphology, suspensory ligaments, muscle tendons and stapes annular ligament."},
 {id:S.earLig,title:"The functional significance of the suspending ligaments of the ear ossicle chain",publisher:"Laryngo-Rhino-Otologie / PubMed",url:"https://pubmed.ncbi.nlm.nih.gov/2712975/",scope:"Functional role of malleolar suspensory ligaments."},
 {id:S.ossiculoplasty,title:"Ossiculoplasty",publisher:"StatPearls / NCBI Bookshelf",url:"https://www.ncbi.nlm.nih.gov/books/NBK563162/",scope:"Ossicular-chain discontinuity, conductive hearing loss and reconstructive surgery."},
 {id:S.dislocation,title:"Ossicular-Chain Dislocation",publisher:"StatPearls / NCBI Bookshelf",url:"https://www.ncbi.nlm.nih.gov/books/NBK560621/",scope:"Traumatic ossicular dislocation, diagnostic assessment and conductive hearing loss."},
 {id:S.stapesSurgery,title:"Stapes Surgery for Otosclerosis",publisher:"StatPearls / NCBI Bookshelf",url:"https://www.ncbi.nlm.nih.gov/books/NBK562205/",scope:"Stapes fixation, otosclerosis, stapedotomy/stapedectomy and operative anatomical considerations."},
 {id:S.hyoid,title:"Anatomy, Head and Neck: Hyoid Bone",publisher:"StatPearls / NCBI Bookshelf",url:"https://www.ncbi.nlm.nih.gov/books/NBK539726/",scope:"Hyoid morphology, attachments, regional blood supply and muscle nerve relationships."},
 {id:S.swallow,title:"Anatomy, Head and Neck: Swallowing",publisher:"StatPearls / NCBI Bookshelf",url:"https://www.ncbi.nlm.nih.gov/books/NBK554405/",scope:"Coordinated hyoid-laryngeal excursion during swallowing."},
 {id:S.asha,title:"Adult Dysphagia",publisher:"American Speech-Language-Hearing Association",url:"https://www.asha.org/practice-portal/clinical-topics/adult-dysphagia/",scope:"Assessment-led dysphagia management and exercise categories."},
 {id:S.cervical,title:"Anatomy, Back: Cervical Vertebrae",publisher:"StatPearls / NCBI Bookshelf",url:"https://www.ncbi.nlm.nih.gov/books/NBK459200/",scope:"Cervical vertebral morphology, C1-C2 mechanics and vertebral artery passage."},
 {id:S.thoracic,title:"Anatomy, Back: Thoracic Vertebrae",publisher:"StatPearls / NCBI Bookshelf",url:"https://www.ncbi.nlm.nih.gov/sites/books/NBK459153/",scope:"Thoracic vertebral morphology, costal facets and rib articulations."},
 {id:S.lumbar,title:"Anatomy, Back: Lumbar Vertebrae",publisher:"StatPearls / NCBI Bookshelf",url:"https://www.ncbi.nlm.nih.gov/books/NBK459278/",scope:"Lumbar morphology, facet orientation, load transmission and clinical anatomy."},
 {id:S.sacral,title:"Anatomy, Back: Sacral Vertebrae",publisher:"StatPearls / NCBI Bookshelf",url:"https://www.ncbi.nlm.nih.gov/books/NBK551653/",scope:"Sacral morphology, foramina and sacroiliac relationships."},
 {id:S.coccyx,title:"Anatomy, Back: Coccygeal Vertebrae",publisher:"StatPearls / NCBI Bookshelf",url:"https://www.ncbi.nlm.nih.gov/books/NBK549870/",scope:"Coccygeal segment variation, fusion and coccydynia."},
 {id:S.vascular,title:"Anatomy, Back: Vertebral Canal Blood Supply",publisher:"StatPearls / NCBI Bookshelf",url:"https://www.ncbi.nlm.nih.gov/books/NBK541083/",scope:"Spinal cord arterial supply and vertebral canal vascular relationships."},
 {id:S.column,title:"Anatomy, Back: Vertebral Column",publisher:"StatPearls / NCBI Bookshelf",url:"https://www.ncbi.nlm.nih.gov/books/NBK525969/",scope:"Vertebral column organization and spinal functions."},
 {id:S.iliolumbar,title:"Deferent Anatomical Presentations of Iliolumbar Ligament: A Cadaveric Study",publisher:"BioMed Research International, 2022; PMCID PMC9705086; PMID 36452060",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9705086/",scope:"Human cadaveric evidence of variable iliolumbar ligament origins, including an anterior-band attachment involving the L4 vertebral body in a subset of specimens; L5 remains the most frequent origin."}
];

const v=<T,>(value:T,sourceIds:string[],note?:string):ResearchField<T>=>({status:"verified",value,sourceIds,...(note?{note}:{})});
const na=<T,>(note:string):ResearchField<T>=>({status:"not-applicable",note});
const variable=<T,>(value:T,sourceIds:string[],note:string):ResearchField<T>=>({status:"variable",value,sourceIds,note});
const p=<T,>(note:string):ResearchField<T>=>({status:"not-yet-researched",note});
const lm=(name:string,description:string,sourceIds:string[]):BoneLandmark=>({name,description,sourceIds});
function pack(x:{position:string;surfaces:string[];processes:string[];landmarks:BoneLandmark[];muscles:ResearchField<string[]>;ligaments:ResearchField<string[]>;articulations:ResearchField<string[]>;joints:ResearchField<string[]>;biomechanics:string[];clinical:string[];injuries:string[];surgery:ResearchField<string[]>;physio:ResearchField<string[]>;sources:string[];blood?:ResearchField<string[]>;nerves?:ResearchField<string[]>}) {
 return {
  positionAndOrientation:v(x.position,x.sources),surfacesAndBorders:v(x.surfaces,x.sources),
  processesFossaeForaminaAndCondyles:v(x.processes,x.sources),importantLandmarks:v(x.landmarks,x.sources),
  attachments:{muscleAttachments:x.muscles,ligamentAttachments:x.ligaments,articulations:x.articulations,jointNames:x.joints},
  bloodSupply:x.blood??p("Individual osseous nutrient-vessel distribution was not established by the reviewed sources; regional vascular supply must not be substituted."),
  nerveRelationships:x.nerves??p("Direct periosteal or osseous sensory innervation was not established; nearby neural passage is not bone innervation."),
  biomechanicalFunctions:v(x.biomechanics,x.sources),
  clinical:{clinicalAnatomy:v(x.clinical,x.sources),commonFracturesAndInjuries:v(x.injuries,x.sources),surgicalAnatomy:x.surgery,physiotherapyRelevance:x.physio}
 };
}
const vf=(a:string[],s:string[])=>v(a,s);
const none=(s:string)=>na<string[]>(s);
function ossicle(k:"malleus"|"incus"|"stapes") {
 const s=[S.ear,S.earCT,S.earLig];
 if(k==="malleus") return pack({
  position:"Lateral and proximal ossicle; manubrium is embedded in the medial tympanic membrane and the superior head articulates with the incus.",
  surfaces:["Head with incudal articular surface","Neck","Manubrium (handle) attached to tympanic membrane"],
  processes:["Anterior process","Lateral process"],
  landmarks:[lm("Head","Articulates with incus.",s),lm("Manubrium","Anchored to tympanic membrane.",s),lm("Anterior process","Related to anterior malleolar ligament.",s),lm("Lateral process","Projects toward tympanic membrane.",s)],
  muscles:vf(["Tensor tympani tendon inserts on the upper manubrium/neck; contraction tenses the tympanic membrane and stiffens the chain."],[S.ear,S.earCT]),
  ligaments:vf(["Anterior malleolar ligament","Superior malleolar ligament","Lateral malleolar ligament"],[S.earCT,S.earLig]),
  articulations:vf(["Head articulates with body of incus."],s),joints:vf(["Specialized synovial incudomalleolar joint; distinguish its small middle-ear anatomy from appendicular limb joints."],s),
  biomechanics:["Receives tympanic membrane vibration and transfers it to incus.","Participates in ossicular lever action and middle-ear impedance matching."],
  clinical:["Ossicular discontinuity or malleus displacement may impair conductive hearing.","No direct musculoskeletal physiotherapy target is present in an intact malleus."],
  injuries:["Traumatic ossicular-chain disruption or dislocation."],
  surgery:vf(["Selected conductive-chain disorders may require specialist tympanoplasty or ossiculoplasty."],[S.ear,S.earCT,S.ossiculoplasty,S.dislocation]),
  physio:none("No direct physiotherapy intervention is established for the malleus; audiological rehabilitation is distinct from musculoskeletal physiotherapy."),
  sources:s,blood:p("Specific arterial supply to the malleus as an individual bone was not established."),nerves:p("Direct malleus periosteal sensory innervation was not established.")
 });
 if(k==="incus") return pack({
  position:"Intermediate ossicle; body articulates with malleus and long crus descends to the stapes.",
  surfaces:["Body with malleolar articular surface","Short crus directed posteriorly","Long crus directed inferiorly"],
  processes:["Short crus","Long crus","Lenticular process at distal long crus"],
  landmarks:[lm("Body","Articulates with malleus head.",s),lm("Short crus","Supported by posterior incudal ligament.",s),lm("Lenticular process","Articulates with stapes head.",s)],
  muscles:none("No skeletal muscle has a direct insertion on the incus in the reviewed sources."),
  ligaments:vf(["Posterior incudal ligament supports the short process in the incudal fossa."],[S.earCT]),
  articulations:vf(["Body with malleus; lenticular process with stapes."],s),
  joints:vf(["Specialized synovial incudomalleolar joint","Specialized synovial incudostapedial joint"],s),
  biomechanics:["Transfers malleus movement to stapes through the long crus and lenticular process.","Forms the intermediate lever component of the ossicular chain."],
  clinical:["Incus, especially the long process, may erode in chronic middle-ear disease; discontinuity can cause conductive hearing loss."],
  injuries:["Ossicular dislocation or erosion, commonly affecting the long-process/incudostapedial connection."],
  surgery:vf(["May be repositioned, reshaped or bypassed by prosthesis in specialist ossiculoplasty."],[S.ear,S.earCT,S.ossiculoplasty,S.dislocation]),
  physio:none("No direct physiotherapy intervention is established for the incus; hearing rehabilitation is distinct."),
  sources:s,blood:p("Specific arterial supply to the incus as an individual bone was not established."),nerves:p("Direct incus periosteal sensory innervation was not established.")
 });
 return pack({
  position:"Most medial ossicle; head articulates with incus and footplate occupies the oval window, retained by annular ligament.",
  surfaces:["Head (capitulum)","Neck","Anterior and posterior crura","Footplate (base)"],
  processes:["Anterior crus","Posterior crus","Footplate"],
  landmarks:[lm("Head","Articulates with lenticular process of incus.",s),lm("Crura","Form the stapes arch.",s),lm("Footplate","Moves at oval window; annular ligament couples it to the window margin.",s)],
  muscles:vf(["Stapedius tendon inserts on the neck of stapes and modulates stapes movement."],[S.ear,S.earCT]),
  ligaments:vf(["Annular ligament secures footplate to oval-window margin; distinct from malleal and incudal suspensory ligaments."],[S.earCT]),
  articulations:vf(["Head with lenticular process of incus; footplate is ligament-coupled to oval window."],s),
  joints:vf(["Specialized synovial incudostapedial joint; oval-window interface is ligamentous, not a synovial joint."],s),
  biomechanics:["Footplate motion transfers mechanical energy into inner-ear fluids.","Ossicular lever action and tympanic-membrane/oval-window area ratio support impedance matching."],
  clinical:["Stapes fixation, including otosclerosis, can produce conductive hearing impairment.","Stapes mobility is an otologic/audiological issue, not a musculoskeletal physiotherapy target."],
  injuries:["Ossicular-chain trauma may disrupt incudostapedial coupling; footplate injury is clinically important due to proximity to inner ear."],
  surgery:vf(["Stapedotomy/stapedectomy and prosthetic reconstruction are specialist otologic procedures in selected fixation disorders."],[S.ear,S.earCT,S.stapesSurgery]),
  physio:none("No direct physiotherapy treatment is established for the stapes; audiological/otologic rehabilitation is distinct."),
  sources:s,blood:p("Specific arterial supply to the stapes as an individual bone was not established."),nerves:p("Direct stapes periosteal sensory innervation was not established.")
 });
}
function hyoid() {
 const s=[S.hyoid,S.swallow,S.asha];
 return pack({
  position:"Solitary U-shaped anterior-neck bone, inferior to mandible, usually around C3–C4 in adults and superior to thyroid cartilage; it does not directly articulate with another bone.",
  surfaces:["Body with anterior and posterior surfaces","Paired greater cornua extending posterolaterally","Paired lesser cornua at body/greater-cornu junction"],
  processes:["Body","Right and left greater cornua","Right and left lesser cornua"],
  landmarks:[lm("Body","Central quadrilateral part.",s),lm("Greater cornu","Long lateral horn; muscular and membrane attachment region.",s),lm("Lesser cornu","Small superior projection associated with stylohyoid ligament.",s)],
  muscles:vf(["Suprahyoid: mylohyoid and geniohyoid attach to body; stylohyoid attaches near body/greater-cornu junction.","Infrahyoid: sternohyoid and omohyoid insert on body; thyrohyoid inserts on inferior body and greater cornu.","Hyoglossus and middle pharyngeal constrictor originate from hyoid; do not mislabel origins as insertions."],[S.hyoid,S.swallow]),
  ligaments:vf(["Stylohyoid ligament extends from styloid process to lesser cornu."],[S.hyoid]),
  articulations:variable(["The hyoid has no articulation with another bone; its greater and lesser cornua meet the body at junctions that may be fibrous or synovial."],[S.hyoid],"The body–cornu junction morphology varies; this does not create an articulation with another bone."),
  joints:variable(["Variable fibrous or synovial junctions between hyoid body and cornua; no conventional joint with an adjacent bone."],[S.hyoid],"The body–cornu junction may be fibrous or synovial and may fuse with age."),
  biomechanics:["Anchors tongue, floor-of-mouth, pharyngeal and laryngeal muscles.","During pharyngeal swallowing, suprahyoid activity elevates and anteriorly displaces the hyoid-laryngeal complex; infrahyoids subsequently help depress and stabilize it.","Excursion contributes to airway protection and upper oesophageal sphincter opening as part of coordinated swallowing."],
  clinical:["Hyoid position/excursion are relevant to swallowing, airway protection and phonation.","Hyoid fracture is uncommon but may accompany significant anterior-neck trauma and associated airway injury."],
  injuries:["Rare hyoid fracture, typically in significant direct neck trauma; associated soft-tissue and airway injury require evaluation."],
  surgery:vf(["Hyoid is an anatomical landmark in selected airway, laryngeal and upper-neck procedures; operative relevance is pathology-specific."],[S.hyoid]),
  physio:vf(["Dysphagia rehabilitation is assessment-led and may include clinician-selected swallowing exercises or manoeuvres.","Do not label every swallowing exercise as direct hyoid treatment; selection and safety require swallowing assessment."],[S.swallow,S.asha]),
  sources:s,blood:vf(["Regional contributions include suprahyoid branch of lingual artery and infrahyoid branch of superior thyroid artery; submental branch may supply adjacent suprahyoid tissues."],[S.hyoid]),
  nerves:vf(["Mylohyoid nerve (V3) supplies mylohyoid/anterior digastric; facial nerve (VII) supplies stylohyoid/posterior digastric; C1 fibres via hypoglossal nerve supply geniohyoid; ansa cervicalis (C1–C3) supplies most infrahyoids.","These are motor nerves to attached muscles, not direct sensory innervation of the hyoid bone."],[S.hyoid])
 });
}
function vertebra(b:BoneRecord) {
 const id=b.id,n=Number(id.match(/(\d+)$/)?.[1]??0),c=id.includes("-c"),t=id.includes("-t"),l=id.includes("-l");
 const s=c?[S.cervical,S.column,S.vascular]:t?[S.thoracic,S.column,S.vascular]:l?[S.lumbar,S.column,S.vascular]:id==="ax-sacrum"?[S.sacral,S.column,S.vascular]:[S.coccyx,S.column];
 let pos="",sur:string[]=[],proc:string[]=[],marks:BoneLandmark[]=[],mus:string[]=[],lig:string[]=[],art:string[]=[],joint:string[]=[],bio:string[]=[],clin:string[]=[],inj:string[]=[],surg:string[]=[],phys:string[]=[];
 if(c&&n===1){
  pos="C1 (atlas) is the uppermost cervical vertebra between occipital condyles and C2; a ring without a conventional body or spinous process.";
  sur=["Anterior arch with anterior tubercle and facet for dens","Posterior arch with posterior tubercle and vertebral-artery groove","Paired lateral masses with superior and inferior articular facets"];
  proc=["Anterior and posterior arches","Lateral masses","Transverse processes with transverse foramina"];
  marks=[lm("Superior articular facets","Concave facets articulate with occipital condyles.",s),lm("Dens facet","On posterior surface of anterior arch.",s),lm("Vertebral-artery groove","On superior posterior arch.",s)];
  mus=["Rectus capitis anterior/lateralis and obliquus capitis superior/inferior attach in the atlas region; exact footprints are muscle-specific."];
  lig=["Transverse ligament of atlas (attaching to the medial tubercles of the C1 lateral masses)","Anterior and posterior atlanto-occipital membranes","Anterior and posterior atlanto-axial membranes"];
  art=["Occipital condyles","Dens of C2","Inferior articular facets of C2"];
  joint=["Paired atlanto-occipital synovial joints","Median atlanto-axial pivot joint","Paired lateral atlanto-axial plane joints"];
  bio=["Transfers head load through lateral masses; nodding occurs predominantly at atlanto-occipital joints and rotation around dens at C1–C2."];
  clin=["Atlas ring fracture (Jefferson pattern); transverse atlantal ligament integrity is critical to stability."];
  inj=["Atlas ring fracture","Transverse atlantal ligament injury/atlanto-axial instability"];
  surg=["C1 lateral-mass fixation requires protection of vertebral artery and neural structures."];
  phys=["Upper-cervical rehabilitation depends on fracture stability and ligament integrity; no mobilization before appropriate clearance."];
 } else if(c&&n===2){
  pos="C2 (axis) lies below C1 and is distinguished by the dens projecting superiorly from its body.";
  sur=["Body bearing dens","Superior articular facets for atlas lateral masses","Posterior arch/lamina and spinous process"];
  proc=["Dens (odontoid process)","Superior and inferior articular processes","Transverse processes with transverse foramina"];
  marks=[lm("Dens","Pivot for atlas rotation, restrained posteriorly by transverse ligament.",s),lm("Dens apex","Apical ligament attachment region.",s),lm("Alar ligament attachments","Attach to dens.",s)];
  mus=["Rectus capitis posterior major and obliquus capitis inferior attach to C2 spinous process; other deep cervical attachments are muscle-specific."];
  lig=["Alar ligaments attach to the dens and medial occipital condyles","Apical ligament attaches the dens apex to the anterior margin of the foramen magnum"];
  art=["Dens with anterior arch of C1","Dens related posteriorly to transverse ligament","Superior facets with C1; inferior facets with C3"];
  joint=["Median atlanto-axial pivot joint","Lateral atlanto-axial plane joints","C2–C3 facet joints"];
  bio=["Dens is pivot for atlanto-axial rotation; C1–C2 provides a major share of cervical axial rotation."];
  clin=["Odontoid fracture classification depends on fracture level; transverse ligament injury may compromise stability."];
  inj=["Odontoid fracture","Hangman fracture involving C2 pars interarticularis"];
  surg=["Odontoid fixation or C1–C2 fusion is selected according to fracture pattern, displacement and ligament status."];
  phys=["Rehabilitation after upper-cervical fracture/fusion requires specialist clearance and protection of rotational stability."];
 } else if(c){
  pos=n===7?"C7 (vertebra prominens) is the transitional lower cervical vertebra; its long prominent spinous process is usually non-bifid.":"C"+n+" is a typical subaxial cervical vertebra adapted for mobility and neurovascular passage.";
  sur=["Small vertebral body (uncinate processes at typical subaxial levels)","Large triangular vertebral foramen","Superior and inferior articular facets","Transverse processes with transverse foramina"];
  proc=["Transverse processes with anterior/posterior tubercles","Transverse foramen","Bifid spinous process common C3–C6; C7 usually long and non-bifid"];
  marks=[lm("Transverse foramen","Vertebral vessels and sympathetic plexus pass through; vertebral artery usually enters at C6, with variants.",s),lm(n===7?"Prominent spinous process":"Uncinate processes","Regional landmarks; exact morphology varies by level.",s)];
  if(n===6)marks.push(lm("Carotid tubercle","Prominent anterior tubercle of the C6 transverse process; a landmark related to the common carotid artery.",s));
  mus=["Cervical muscles attach to spinous and transverse processes; examples include scaleni, levator scapulae, longus colli and deep posterior cervical muscles."];
  lig=["Anterior/posterior longitudinal ligaments","Ligamenta flava","Interspinous and supraspinous ligaments","Intertransverse ligaments","Facet capsules"];
  art=["Adjacent vertebral bodies via discs","Adjacent articular processes at facet joints","C7 transitions to T1"];
  joint=["Intervertebral symphyses","Cervical zygapophyseal joints"];
  bio=["Cervical lordosis balances head and permits flexion, extension, lateral flexion and rotation.","Transverse foramina provide a protected neurovascular route with level-specific variation."];
  clin=["Cervical spondylosis, radiculopathy and canal/foraminal stenosis involve discs, facet/uncovertebral joints and neural structures."];
  inj=["Cervical fracture/dislocation, facet injury and whiplash-associated soft-tissue injury."];
  surg=["Anterior cervical discectomy/fusion and posterior decompression/fixation require level confirmation and neural/vascular protection."];
  phys=["Rehabilitation is diagnosis-specific; instability, fracture or myelopathy requires medical assessment and precautions."];
 } else if(t){
  pos="T"+n+" is a thoracic vertebra in the kyphotic rib-bearing region; costal facet pattern varies by level.";
  sur=["Generally heart-shaped body","Vertebral foramen","Superior and inferior articular processes","Posteriorly projecting spinous process"];
  proc=["Costal facets/demifacets on body","Transverse processes; transverse costal facets usually T1–T10 but absent T11–T12","Spinous process"];
  marks=[lm("Costal facets","T2–T9 generally typical; T1, T10, T11 and T12 are atypical.",s),lm("Thoracic spinous process","Usually slopes inferiorly, especially in mid-thoracic region.",s)];
  if(n===1)sur.push("T1 has a complete superior facet for rib 1 and commonly an inferior demifacet for rib 2.");
  if(n===2)sur.push("T2 commonly has a superior demifacet for rib 2 and an inferior demifacet for rib 3.");
  if(n>=3&&n<=8)sur.push("The typical body has superior and inferior demifacets for the heads of the same-numbered rib and the next inferior rib, respectively.");
  if(n===9)sur.push("T9 costal-facet pattern is transitional and variable; an inferior demifacet may be absent.");
  if(n===10)sur.push("T10 commonly has one complete costal facet for rib 10; pattern may vary.");
  if(n===11||n===12)proc.push("No transverse costal facet; rib articulates with complete body facet.");
  if(n===12)proc.push("T12 is transitional, with thoracic superior and lumbar-like inferior facets.");
  mus=["Thoracic spinous/transverse processes provide attachments for intrinsic and extrinsic back muscles; exact attachment is muscle- and level-specific."];
  lig=["Anterior/posterior longitudinal ligaments","Ligamenta flava","Interspinous, supraspinous and intertransverse ligaments","Costovertebral and costotransverse ligaments"];
  art=["Adjacent vertebral bodies through discs","Adjacent articular processes","Rib heads at costal facets; rib tubercles at transverse facets where present"];
  joint=["Intervertebral symphyses","Thoracic facet joints","Costovertebral joints","Costotransverse joints where facets are present"];
  bio=["Thoracic kyphosis and rib attachments support thorax and respiratory mechanics.","Facet orientation and rib cage constrain motion; thoracic rotation is relatively available."];
  clin=["Thoracic fracture consequences depend on trauma pattern, canal dimensions and spinal-cord involvement."];
  inj=["Compression/burst fracture","Fracture-dislocation","Costovertebral or costotransverse injury"];
  surg=["Thoracic decompression/instrumentation requires protection of spinal cord, segmental vessels, pleura and rib articulations."];
  phys=["Thoracic rehabilitation may address mobility, posture and rib-cage mechanics when indicated; fracture stability guides loading."];
 } else if(l){
  pos="L"+n+" is a lumbar weight-bearing vertebra in the lordotic lower back; vertebral body size increases caudally.";
  sur=["Large kidney-shaped vertebral body","Triangular vertebral foramen","Thick pedicles and laminae","Superior and inferior articular facets"];
  proc=["Short broad spinous process","Costiform transverse processes","Mammillary processes on superior articular processes","Accessory processes near transverse-process bases"];
  marks=[lm("Mammillary process","Attachment landmark for multifidus and intertransversarii-related structures.",s),lm("Accessory process","Small projection near transverse-process base.",s),lm("Vertebral endplate","Disc interface for load transfer and diffusion.",s)];
  mus=["Multifidus/rotatores attach to posterior elements; erector spinae to posterior processes; psoas major and quadratus lumborum relate to bodies/transverse processes; exact footprints vary by level."];
  lig=["Anterior/posterior longitudinal ligaments","Ligamenta flava","Interspinous, supraspinous and intertransverse ligaments","Facet capsules"];
  art=["Adjacent bodies through discs","Adjacent articular processes at facet joints","L5 articulates with sacral base"];
  joint=["Intervertebral symphyses","Lumbar zygapophyseal joints"];
  bio=["Disc and paired facet joints form a coupled three-joint motion segment.","Facet orientation favours flexion/extension and lateral flexion while limiting axial rotation; lumbar bodies transmit high compressive loads."];
  clin=["Disc degeneration/herniation, facet arthropathy, stenosis, spondylolysis and spondylolisthesis are clinically important."];
  inj=["Compression/burst fracture","Pars stress defect/spondylolysis","Traumatic or degenerative spondylolisthesis"];
  surg=["Decompression, discectomy and fusion depend on level, neural anatomy, approach-related vessels/viscera and stability."];
  phys=["Rehabilitation may address graded trunk loading, movement control and function in diagnosed lumbar disorders; no universal protocol is inferred."];
  if(n===4){lig.push("Variable attachment: the anterior band of the iliolumbar ligament may arise partly from the L4 vertebral body in some individuals; the most frequent origin remains the L5 transverse process.");}
  if(n===5){proc.push("L5 has large transverse processes and a wedge-shaped body at the lumbosacral junction.");lig.push("The iliolumbar ligament most commonly attaches to the L5 transverse process; its bands and insertions vary.");}
 } else if(id==="ax-sacrum"){
  pos="Single adult midline wedge-shaped bone formed by fusion of five sacral vertebrae, between L5 and coccyx, forming posterior pelvic wall.";
  sur=["Concave pelvic surface with transverse ridges and four pairs of anterior sacral foramina","Convex dorsal surface with median/intermediate/lateral crests","Lateral auricular surfaces","Base superiorly and apex inferiorly"];
  proc=["Sacral promontory","Sacral canal and hiatus","Anterior and posterior sacral foramina","Sacral crests and cornua"];
  marks=[lm("Promontory","Projecting anterior margin of S1 base.",s),lm("Auricular surface","Articulates with ilium at sacroiliac joint.",s),lm("Sacral hiatus","Inferior opening of sacral canal due to variable laminar non-fusion.",s)];
  mus=["Piriformis arises from pelvic surface; multifidus/erector spinae attach dorsally; gluteal and pelvic-floor structures have sacral attachments."];
  lig=["Anterior/posterior/interosseous sacroiliac ligaments","Sacrotuberous and sacrospinous ligaments","Iliolumbar and lumbosacral ligaments"];
  art=["L5 superiorly","Right and left ilia at SI joints","Coccyx inferiorly"];
  joint=["Lumbosacral symphysis and paired facets","Paired sacroiliac joints","Sacrococcygeal symphysis"];
  bio=["Transfers trunk load from L5 through SI joints to pelvic ring and lower limbs.","Sacral wedge and pelvic ligaments contribute to stability; SI movement is small and variable."];
  clin=["Fractures may involve sacral foramina/canal and sacral nerve roots; pelvic ring injury may coexist."];
  inj=["Sacral insufficiency fracture","Traumatic sacral fracture involving foramina or canal"];
  surg=["Sacral fixation/decompression requires mapping sacral nerve roots, foramina, canal and pelvic neurovascular structures."];
  phys=["Rehabilitation after sacral/pelvic injury or lumbopelvic surgery follows stability, fixation and weight-bearing orders."];
 } else {
  pos="Terminal vertebral bone, usually formed by three to five coccygeal segments with variable fusion; curves anteriorly into pelvis.";
  sur=["Base articulating with sacral apex","Anterior pelvic and posterior surfaces","Apex inferiorly"];
  proc=["Coccygeal cornua at base","Rudimentary transverse processes, most evident on first segment"];
  marks=[lm("Coccygeal cornua","Related to sacral cornua and posterior sacrococcygeal ligament.",s),lm("Base and apex","Proximal articulation and distal tip.",s)];
  mus=["Levator ani and coccygeus attach to coccyx; gluteus maximus and anococcygeal structures have variable relationships."];
  lig=["Anterior/posterior/lateral sacrococcygeal ligaments","Sacrotuberous and sacrospinous ligament relationships","Anococcygeal ligament/raphe"];
  art=["Sacral apex at sacrococcygeal joint; intersegmental unions vary."];
  joint=["Sacrococcygeal symphysis may partially or completely fuse with age; intercoccygeal fusion is variable."];
  bio=["Provides attachment/support for pelvic floor and contributes to sitting balance; mobility varies."];
  clin=["Coccydynia may follow trauma or childbirth-related injury; abnormal mobility and fusion patterns vary."];
  inj=["Contusion, fracture or fracture-dislocation; persistent coccydynia."];
  surg=["Coccygectomy is reserved for selected refractory cases after evaluation; variation affects operative planning."];
  phys=["Pelvic-floor/functional rehabilitation may be considered after assessment in selected coccydynia; no universal protocol is implied."];
 }
 const direct=vf(mus,s),ligf=l&&n===4?variable(lig,[...s,S.iliolumbar],"Human cadaveric studies document an occasional anterior iliolumbar ligament band arising partly from the L4 vertebral body; the dominant attachment pattern involves L5."):vf(lig,l&&n===5?[...s,S.iliolumbar]:s),artf=vf(art,s),jointf=id==="ax-coccyx"?variable(joint,s,"Coccygeal segment number and sacrococcygeal/intercoccygeal fusion patterns vary with age and individual anatomy."):vf(joint,s);
 return pack({position:pos,surfaces:sur,processes:proc,landmarks:marks,muscles:direct,ligaments:ligf,articulations:artf,joints:jointf,biomechanics:bio,clinical:clin,injuries:inj,surgery:vf(surg,s),physio:vf(phys,s),sources:s,
  blood:p("The reviewed sources establish regional spinal-cord and segmental vascular pathways but do not adequately map nutrient arteries to this individual vertebral bone; retained as pending rather than conflating neural or canal supply with osseous supply."),
  nerves:vf(["Vertebral canal contains spinal cord or cauda equina according to level; intervertebral foramina transmit exiting spinal nerves. Neural passage must not be described as direct bone innervation."],s)
 });
}
export function applyStageTwoResearch(records:BoneRecord[]):{researchedRecords:number;fieldCount:number;verifiedFields:number;notApplicableFields:number;variableFields:number;pendingFields:number;sourceConflictFields:number}{
 const selected=records.filter(b=>b.id.startsWith("ax-ossicle-")||b.id==="ax-hyoid"||/^ax-vertebra-[ctl]\d+$/.test(b.id)||b.id==="ax-sacrum"||b.id==="ax-coccyx");
 for(const b of selected){
  b.details=b.id.startsWith("ax-ossicle-")?ossicle(b.id.includes("malleus")?"malleus":b.id.includes("incus")?"incus":"stapes"):b.id==="ax-hyoid"?hyoid():vertebra(b);
  const ids=new Set(b.sourceIds);
  const visit=(x:any)=>{if(!x||typeof x!=="object")return;if(Array.isArray(x)){x.forEach(visit);return;}if(Array.isArray(x.sourceIds))x.sourceIds.forEach((id:string)=>ids.add(id));Object.values(x).forEach(visit);};
  visit(b.details);b.sourceIds=[...ids];
 }
 const fields=(b:BoneRecord)=>[b.details.positionAndOrientation,b.details.surfacesAndBorders,b.details.processesFossaeForaminaAndCondyles,b.details.importantLandmarks,b.details.attachments.muscleAttachments,b.details.attachments.ligamentAttachments,b.details.attachments.articulations,b.details.attachments.jointNames,b.details.bloodSupply,b.details.nerveRelationships,b.details.biomechanicalFunctions,b.details.clinical.clinicalAnatomy,b.details.clinical.commonFracturesAndInjuries,b.details.clinical.surgicalAnatomy,b.details.clinical.physiotherapyRelevance];
 const all=selected.flatMap(fields);
 return {researchedRecords:selected.length,fieldCount:all.length,verifiedFields:all.filter(f=>f.status==="verified").length,notApplicableFields:all.filter(f=>f.status==="not-applicable").length,variableFields:all.filter(f=>f.status==="variable").length,pendingFields:all.filter(f=>f.status==="not-yet-researched").length,sourceConflictFields:all.filter(f=>f.status==="source-conflict").length};
}
