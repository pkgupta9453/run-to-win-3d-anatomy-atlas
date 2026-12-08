import type { BoneDetails, BoneRecord, BoneSource, ResearchField } from "./types";

const src = {
  openstax: "openstax-skull-7-2",
  skull: "statpearls-skull",
  frontal: "statpearls-frontal-bone",
  mandible: "statpearls-mandible",
  maxilla: "statpearls-maxilla",
  nose: "statpearls-nose-bones",
  occipital: "statpearls-occipital-bone",
  sphenoid: "statpearls-sphenoid-bone",
  ethmoid: "statpearls-ethmoid-bone",
  zygomatic: "statpearls-zygomatic-bone",
  corrugator: "statpearls-corrugator-supercilii",
  temporalRegion: "statpearls-temporal-region",
  styloid: "statpearls-styloid-process",
  scm: "statpearls-sternocleidomastoid",
  digastric: "statpearls-digastric-muscle",
  nasalCavity: "statpearls-nasal-cavity",
  palate: "statpearls-palate",
  procerus: "statpearls-procerus-muscle",
  zygomaticCutaneousLigament: "duan-2022-zygomatic-cutaneous-ligament",
  zygomaticLigament: "anatomy-tensile-strength-zygomatic-ligament-2011",
  lacrimalAvulsion: "gomez-diaz-2019-lacrimal-crest-avulsion",
  palatineFracture: "calandrelli-2022-isolated-palatine-fracture",
  conchaBloodSupply: "al-shouk-tatar-2021-inferior-concha-blood-supply",
  nasalConcha: "statpearls-nasal-concha",
  medialPalpebralLigament: "hwang-2013-medial-palpebral-ligament",
  orbitalAnatomy: "salgado-lopez-2020-orbital-anatomy",
  calvarialVascularization: "lammers-2023-calvarial-vascularization",
  frontalVascular: "elsevier-complete-anatomy-frontal-bone",
  parietalVascular: "elsevier-complete-anatomy-parietal-bone",
  temporalVascular: "elsevier-complete-anatomy-temporal-bone",
  sphenoidVascular: "elsevier-complete-anatomy-sphenoid-bone",
  zygomaticVascular: "herring-ochareon-2016-zygomatic-vascularization",
  mandibleRehab: "meara-2023-mandibular-fracture-physiotherapy",
  maxillaRehab: "statpearls-maxillary-fracture-rehabilitation",
  zygomaticRehab: "statpearls-zygomatic-arch-fracture-rehabilitation",
  temporalRehab: "entuk-temporal-bone-fracture-guideline",
};

const v = <T,>(value: T, sourceIds: string[], note?: string): ResearchField<T> => ({ status: "verified", value, sourceIds, ...(note ? { note } : {}) });
const pending = <T,>(note: string): ResearchField<T> => ({ status: "not-yet-researched", note });
const variable = <T,>(value: T, sourceIds: string[], note: string): ResearchField<T> => ({ status: "variable", value, sourceIds, note });
const na = <T,>(note: string): ResearchField<T> => ({ status: "not-applicable", note });

type Profile = Omit<BoneDetails, never>;
const profile = (x: Partial<BoneDetails>): Profile => ({
  positionAndOrientation: x.positionAndOrientation ?? pending("Bone-specific orientation requires additional source review."),
  surfacesAndBorders: x.surfacesAndBorders ?? pending("Bone-specific surface description requires additional source review."),
  processesFossaeForaminaAndCondyles: x.processesFossaeForaminaAndCondyles ?? pending("Detailed feature inventory requires additional source review."),
  importantLandmarks: x.importantLandmarks ?? pending("Landmark inventory requires additional source review."),
  attachments: {
    muscleAttachments: x.attachments?.muscleAttachments ?? pending("Direct muscular attachments require bone-specific verification."),
    ligamentAttachments: x.attachments?.ligamentAttachments ?? pending("Direct ligament attachments require bone-specific verification."),
    articulations: x.attachments?.articulations ?? pending("Articulating surfaces require bone-specific verification."),
    jointNames: x.attachments?.jointNames ?? pending("Joint relationships require bone-specific verification."),
  },
  bloodSupply: x.bloodSupply ?? pending("Direct intraosseous supply is not established in the sources reviewed for this record."),
  nerveRelationships: x.nerveRelationships ?? pending("Bone-specific nerve relationships require additional source review."),
  biomechanicalFunctions: x.biomechanicalFunctions ?? pending("Bone-specific biomechanical detail requires additional source review."),
  clinical: {
    clinicalAnatomy: x.clinical?.clinicalAnatomy ?? pending("Bone-specific clinical anatomy requires additional source review."),
    commonFracturesAndInjuries: x.clinical?.commonFracturesAndInjuries ?? pending("Bone-specific injury patterns require additional source review."),
    surgicalAnatomy: x.clinical?.surgicalAnatomy ?? pending("Bone-specific surgical anatomy requires additional source review."),
    physiotherapyRelevance: x.clinical?.physiotherapyRelevance ?? pending("Bone-specific rehabilitation relevance requires additional source review."),
  },
});

const profiles: Record<string, Profile> = {
  "ax-cran-frontal": profile({
    positionAndOrientation: v("Unpaired bone forming the forehead and the anterior part of the cranial vault; its orbital plates project posteriorly to form most of the roofs of the orbits and part of the anterior cranial floor.", [src.openstax, src.frontal]),
    surfacesAndBorders: v(["External squamous surface with frontal eminences, superciliary arches and glabella","Internal cerebral surface with impressions and grooves","Orbital parts and nasal part"], [src.openstax, src.frontal]),
    processesFossaeForaminaAndCondyles: v(["Supraorbital notch or foramen","Frontal sinus","Zygomatic process","Nasal part and nasal spine","Orbital plates"], [src.openstax, src.frontal]),
    importantLandmarks: v([
      {name:"Glabella",description:"Midline smooth prominence between the superciliary arches.",sourceIds:[src.openstax,src.frontal]},
      {name:"Supraorbital margin and notch/foramen",description:"Superior orbital rim; transmits the supraorbital neurovascular bundle.",sourceIds:[src.openstax,src.frontal]},
      {name:"Frontal sinus",description:"Variable air space within the frontal bone.",sourceIds:[src.openstax,src.frontal]},
    ], [src.openstax,src.frontal]),
    attachments: {
      muscleAttachments: v(["Corrugator supercilii originates from the medial supraorbital ridge of the frontal bone and inserts into the dermis of the medial eyebrow."], [src.corrugator], "The orbicularis oculi attachment complex is not assigned to the frontal bone here because its medial orbital attachments span adjacent structures and require a dedicated orbital source."),
      ligamentAttachments: pending("Specific periosteal and medial orbital ligament attachment details require a dedicated orbital anatomy source."),
      articulations: v(["Parietal bones","Sphenoid","Ethmoid","Nasal bones","Maxillae","Lacrimal bones","Zygomatic bones"], [src.openstax,src.frontal]),
      jointNames: v(["Coronal suture","Frontonasal sutures","Frontozygomatic sutures","Frontomaxillary sutures","Frontolacrimal sutures","Sphenofrontal and frontoethmoidal sutures"], [src.openstax,src.frontal]),
    },
    bloodSupply: v(["The middle meningeal artery is listed as an arterial source for the frontal bone. A five-cadaver vascular injection study also demonstrated maxillary-artery-derived periosteal supply to the frontal calvarium; this does not establish a complete intraosseous arterial map."],[src.frontalVascular,src.calvarialVascularization], "The periosteal territory is identified separately from the intraosseous circulation; scalp vessels are not assumed to supply the frontal bone directly."),
    nerveRelationships: v(["Supraorbital nerve and vessels pass through the supraorbital notch/foramen; this is a relationship to an opening, not a nerve supply to the bone."], [src.openstax,src.frontal]),
    biomechanicalFunctions: v(["Contributes to protection of the frontal lobes.","Forms the forehead and superior orbital margins/roofs."], [src.openstax,src.frontal]),
    clinical: {
      clinicalAnatomy: v(["Frontal sinus anatomy and its relation to the orbit and anterior cranial fossa are important in trauma and sinus surgery.","Frontal bone fractures may coexist with orbital, sinus or intracranial injury."], [src.frontal]),
      commonFracturesAndInjuries: v(["Frontal bone fractures occur in craniofacial trauma; evaluate for frontal sinus, orbital and intracranial extension."], [src.frontal]),
      surgicalAnatomy: v(["Frontal sinus and orbital roof boundaries must be considered during frontal sinus and craniofacial procedures."], [src.frontal]),
      physiotherapyRelevance: pending("A bone-specific physiotherapy recommendation is not established by the anatomical sources currently registered; require rehabilitation or clinical outcome evidence before marking verified."),
    },
  }),
  "ax-cran-parietal": profile({
    positionAndOrientation: v("Paired bones forming much of the superior and superolateral cranial vault; the two parietals meet at the sagittal suture.", [src.openstax,src.skull]),
    surfacesAndBorders: v(["External convex surface with temporal lines and parietal eminence","Internal concave surface with meningeal vascular grooves and cerebral impressions","Four borders: sagittal, frontal, occipital and squamous"], [src.openstax,src.skull]),
    processesFossaeForaminaAndCondyles: v(["Superior and inferior temporal lines","Parietal foramen may be present near the sagittal border; its presence and patency vary"], [src.openstax,src.skull]),
    importantLandmarks: v([{name:"Parietal eminence",description:"Prominent area on the external surface.",sourceIds:[src.openstax]},{name:"Temporal lines",description:"Curved lines related to temporal fascia and temporalis origin.",sourceIds:[src.openstax]}],[src.openstax]),
    attachments: {
      muscleAttachments: v(["Temporalis arises from the floor of the temporal fossa, including the parietal bone inferior to the inferior temporal line.","Temporal fascia attaches along the superior temporal line."],[src.openstax], "Attachment descriptions refer to the temporal fossa/line region; exact extent varies with the adjacent frontal and temporal bones."),
      ligamentAttachments: pending("No major named ligament attachment specific to the parietal bone established in the sources reviewed."),
      articulations: v(["Opposite parietal","Frontal","Occipital","Temporal","Sphenoid"],[src.openstax,src.skull]),
      jointNames: v(["Sagittal suture","Coronal suture","Lambdoid suture","Squamous suture","Sphenoparietal suture"],[src.openstax,src.skull]),
    },
    bloodSupply: v(["The middle meningeal artery is identified as the arterial supply of the parietal bone."],[src.parietalVascular], "This is a reference-level arterial supply statement; it does not claim a complete map of intraosseous territories or individual vascular variation."),
    nerveRelationships: na("No named nerve traverses or is transmitted through the parietal bone. Meningeal grooves and adjacent periosteal/dural sensory relationships are not classified as a nerve supply to the bone."),
    biomechanicalFunctions: v(["Forms the cranial vault and contributes to protection of the cerebral hemispheres."],[src.openstax,src.skull]),
    clinical: {
      clinicalAnatomy: v(["Pterion is a clinically important junction involving frontal, parietal, temporal and sphenoid bones; the middle meningeal artery lies deep to this region."],[src.skull,src.openstax]),
      commonFracturesAndInjuries: v(["Calvarial fracture patterns may involve the parietal bone; assess for associated intracranial injury rather than treating the bone in isolation."],[src.skull]),
      surgicalAnatomy: v(["Parietal bone is a common region for cranial access and bone-flap procedures; local vascular grooves and thickness must be considered."],[src.skull]),
      physiotherapyRelevance: pending("A bone-specific physiotherapy recommendation is not established by the anatomical sources currently registered; require rehabilitation or clinical outcome evidence before marking verified."),
    },
  }),
  "ax-cran-temporal": profile({
    positionAndOrientation: v("Paired bones forming the inferolateral skull and part of the cranial base; each surrounds the middle and inner ear and contributes to the temporomandibular joint and zygomatic arch.",[src.openstax,src.skull]),
    surfacesAndBorders: v(["Squamous part with temporal surface","Petrous part enclosing the middle and inner ear structures","Mastoid part","Tympanic part surrounding the external acoustic meatus"],[src.openstax,src.skull]),
    processesFossaeForaminaAndCondyles: v(["Zygomatic process","Mastoid process","Styloid process","Mandibular fossa and articular tubercle","External and internal acoustic meatuses","Carotid canal","Jugular foramen contribution","Stylomastoid foramen"],[src.openstax,src.skull]),
    importantLandmarks: v([{name:"Mastoid process",description:"Palpable projection posterior to the auricle; attachment region for several neck muscles.",sourceIds:[src.openstax]},{name:"Zygomatic process",description:"Forms the posterior part of the zygomatic arch.",sourceIds:[src.openstax]},{name:"Mandibular fossa",description:"Articulates with the mandibular condyle at the temporomandibular joint.",sourceIds:[src.openstax]}],[src.openstax,src.skull]),
    attachments: {
      muscleAttachments: v([
        "Sternocleidomastoid inserts on the mastoid process and adjacent superior nuchal region.",
        "The posterior belly of digastric attaches to the mastoid notch.",
        "Stylohyoid, stylopharyngeus and styloglossus arise from the styloid process.",
        "Temporalis arises from the temporal fossa, which includes the squamous temporal bone as part of a broader multi-bone origin area."
      ], [src.scm,src.digastric,src.styloid,src.temporalRegion], "This is a source-supported principal attachment summary, not an exhaustive enthesis atlas. The temporal fossa origin is regional and is not exclusive to the temporal bone."),
      ligamentAttachments: v([
        "Stylohyoid ligament arises from the styloid process and attaches to the lesser cornu of the hyoid.",
        "Stylomandibular ligament arises from the styloid process apex and attaches to the mandibular ramus."
      ], [src.styloid], "These are the named styloid-process ligament attachments; the list is not an exhaustive catalogue of all TMJ capsular fibers."),
      articulations: v(["Parietal","Occipital","Sphenoid","Zygomatic","Mandible"],[src.openstax,src.skull]),
      jointNames: v(["Squamous, parietomastoid, occipitomastoid and temporozygomatic sutures","Sphenosquamous suture","Petro-occipital and sphenopetrosal synchondroses (developmental joints, typically fused in adults)","Temporomandibular joint"],[src.openstax,src.skull,src.temporalVascular]),
    },
    bloodSupply: v(["The temporal bone is supplied by middle meningeal, posterior auricular and stylomastoid arterial branches. A cadaveric vascular injection study additionally identified maxillary-artery-derived periosteal supply, with anterior and posterior deep temporal arteries codominant in the temporal region."],[src.temporalVascular,src.calvarialVascularization], "The periosteal territory is distinguished from the intraosseous circulation; the study does not provide a complete adult human nutrient-artery map."),
    nerveRelationships: v(["Facial nerve exits through the stylomastoid foramen; the vestibulocochlear nerve enters the internal acoustic meatus with the facial nerve.","Carotid canal transmits the internal carotid artery and sympathetic plexus; these are passage relationships, not innervation of the bone."],[src.openstax,src.skull]),
    biomechanicalFunctions: v(["Contributes to the cranial base and lateral wall.","Provides the mandibular articular surface for jaw movement.","Encloses structures of hearing and balance."],[src.openstax]),
    clinical: {
      clinicalAnatomy: v(["Temporal bone trauma may affect the middle/inner ear, facial nerve, carotid canal or adjacent intracranial structures.","The mastoid process is an important surgical and palpation landmark."],[src.openstax,src.skull]),
      commonFracturesAndInjuries: v(["Temporal bone fractures may be associated with hearing loss, vestibular symptoms, facial nerve injury and cerebrospinal fluid leak; fracture pattern and otic-capsule involvement matter."],[src.skull]),
      surgicalAnatomy: v(["Mastoidectomy and skull-base approaches require precise localization of the facial nerve, sigmoid sinus, tegmen and otic capsule."],[src.skull]),
      physiotherapyRelevance: v(["When temporal bone fracture is associated with post-traumatic vertigo or vestibular dysfunction, vestibular rehabilitation is recommended as symptom-directed rehabilitation."],[src.temporalRehab], "The intervention targets the associated vestibular impairment, not the bone itself or fracture union; use depends on clinical assessment."),
    },
  }),
  "ax-cran-occipital": profile({
    positionAndOrientation: v("Unpaired bone forming the posterior and inferior cranial vault and much of the posterior cranial base; the foramen magnum surrounds the cervicomedullary junction.",[src.openstax,src.skull,src.occipital]),
    surfacesAndBorders: v(["External squamous surface with nuchal lines and external occipital protuberance","Internal surface with cerebral/cerebellar fossae and venous sinus grooves","Basilar part and paired lateral parts around the foramen magnum"],[src.openstax,src.skull,src.occipital]),
    processesFossaeForaminaAndCondyles: v(["Foramen magnum","Occipital condyles","Hypoglossal canals","External occipital protuberance","Superior and inferior nuchal lines","Clivus"],[src.openstax,src.skull,src.occipital]),
    importantLandmarks: v([{name:"External occipital protuberance",description:"Midline posterior palpable prominence and attachment landmark.",sourceIds:[src.openstax,src.occipital]},{name:"Occipital condyles",description:"Articulate with the superior articular facets of the atlas.",sourceIds:[src.openstax,src.occipital]},{name:"Foramen magnum",description:"Passage for the medulla/spinal cord and associated neurovascular structures.",sourceIds:[src.openstax,src.occipital]}],[src.openstax,src.occipital]),
    attachments: {
      muscleAttachments: v(["Trapezius, sternocleidomastoid, splenius capitis and semispinalis capitis attach along the nuchal region.","Rectus capitis posterior major/minor and obliquus capitis superior attach near the nuchal lines and occipital region."],[src.openstax,src.occipital], "Individual attachment sites overlap and vary by muscle; this is a regional summary, not a complete enthesis atlas."),
      ligamentAttachments: v(["Nuchal ligament attaches at the external occipital protuberance and medial nuchal region.","Alar ligament attaches to the occipital region on the medial side of the occipital condyle."],[src.occipital]),
      articulations: v(["Right and left atlas (C1) at the occipital condyles","Sphenoid at the clivus","Parietal and temporal bones at the cranial sutures"],[src.openstax,src.skull,src.occipital]),
      jointNames: v(["Atlanto-occipital joints","Lambdoid and occipitomastoid sutures","Spheno-occipital synchondrosis in development, typically fused in adults"],[src.openstax,src.skull,src.occipital]),
    },
    bloodSupply: pending("The occipital artery is documented as supplying the overlying occipital scalp/region, but this regional scalp supply does not establish intraosseous or diploic supply to the occipital bone. The cited mastoid-branch diploic supply concerns the mastoid/temporal region, not the occipital bone. A bone-specific vascular source is required."),
    nerveRelationships: v(["Hypoglossal nerve (CN XII) passes through the hypoglossal canal.","Foramen magnum transmits the medulla/spinal cord and spinal roots of accessory nerve; vertebral arteries and associated structures also pass through."],[src.openstax,src.skull,src.occipital]),
    biomechanicalFunctions: v(["Transfers head load to the atlas through the occipital condyles.","Forms the posterior cranial base and protects posterior cranial contents."],[src.openstax,src.occipital]),
    clinical: {
      clinicalAnatomy: v(["Occipital condyle morphology and the foramen magnum are important in craniovertebral junction assessment.","Basilar skull injury can threaten neural and vascular structures."],[src.openstax,src.skull,src.occipital]),
      commonFracturesAndInjuries: v(["Occipital fractures and occipital condyle fractures may accompany high-energy craniovertebral trauma; evaluate for associated ligamentous and neural injury."],[src.skull,src.occipital]),
      surgicalAnatomy: v(["Foramen magnum and occipital condyles are key landmarks in posterior fossa and craniovertebral junction approaches."],[src.skull,src.occipital]),
      physiotherapyRelevance: pending("A bone-specific physiotherapy recommendation is not established by the anatomical sources currently registered; require rehabilitation or clinical outcome evidence before marking verified."),
    },
  }),
  "ax-cran-sphenoid": profile({
    positionAndOrientation: v("Unpaired central skull-base bone, wedged between frontal, temporal and occipital bones; its body lies on the midline and its wings extend laterally.",[src.openstax,src.skull,src.sphenoid]),
    surfacesAndBorders: v(["Body containing the sphenoid sinus","Paired greater and lesser wings","Paired pterygoid processes with medial and lateral plates"],[src.openstax,src.skull,src.sphenoid]),
    processesFossaeForaminaAndCondyles: v(["Sella turcica and hypophyseal fossa","Optic canals","Superior orbital fissures","Foramina rotundum, ovale and spinosum","Pterygoid plates and pterygoid hamuli","Sphenoid sinus"],[src.openstax,src.skull,src.sphenoid]),
    importantLandmarks: v([{name:"Sella turcica",description:"Saddle-shaped depression housing the hypophyseal fossa.",sourceIds:[src.openstax,src.sphenoid]},{name:"Pterygoid plates",description:"Vertical plates projecting inferiorly; the lateral plate provides attachment for pterygoid muscles.",sourceIds:[src.openstax,src.sphenoid]},{name:"Optic canal and superior orbital fissure",description:"Major neurovascular passageways at the orbit and middle cranial fossa.",sourceIds:[src.openstax,src.sphenoid]}],[src.openstax,src.sphenoid]),
    attachments: {
      muscleAttachments: v(["Temporalis attaches to the temporal surface of the greater wing.","The superior head of lateral pterygoid attaches to the infratemporal surface and infratemporal crest of the greater wing; the muscle also attaches to the lateral surface of the lateral pterygoid plate.","Medial pterygoid attaches to the medial surface of the lateral pterygoid plate and the pterygoid fossa.","Superior pharyngeal constrictor attaches to the medial pterygoid plate."],[src.sphenoid]),
      ligamentAttachments: v(["Pterygospinous, interclinoid and caroticoclinoid ligaments are described as intrinsic sphenoid-region ligaments; they may occasionally ossify."],[src.sphenoid]),
      articulations: v(["Frontal","Ethmoid","Occipital","Right and left temporal","Right and left parietal","Right and left zygomatic","Right and left palatine","Right and left vomer"],[src.openstax,src.skull,src.sphenoid]),
      jointNames: v(["Sphenofrontal, sphenoparietal, sphenosquamous, sphenozygomatic, sphenoethmoidal, sphenopalatine and sphenovomerine sutures","Spheno-occipital and sphenopetrosal synchondroses (developmental joints, typically fused in adults)"],[src.openstax,src.skull,src.sphenoid,src.sphenoidVascular]),
    },
    bloodSupply: v(["The middle meningeal artery is listed as an arterial source for the sphenoid bone. A cadaveric injection study also demonstrated maxillary-artery-derived periosteal supply to the sphenoid calvarium."],[src.sphenoidVascular,src.calvarialVascularization], "The internal carotid artery traversing the carotid canal is not interpreted here as proof of nutrient supply to the sphenoid bone; periosteal and intraosseous territories are not conflated."),
    nerveRelationships: v(["Optic nerve (CN II) passes through optic canal.","CN III, IV, V1, VI and ophthalmic veins pass through the superior orbital fissure.","Maxillary nerve (V2) passes through foramen rotundum; mandibular nerve (V3) through foramen ovale; middle meningeal artery enters via foramen spinosum."],[src.openstax,src.skull,src.sphenoid]),
    biomechanicalFunctions: v(["Acts as a central keystone of the cranial base and contributes to the orbit, nasal cavity and middle cranial fossa.","Pterygoid processes provide attachment sites for muscles involved in mastication and soft-palate function."],[src.openstax,src.sphenoid]),
    clinical: {
      clinicalAnatomy: v(["The sphenoid sinus, sella turcica and optic apparatus are closely related; these relationships are important in transsphenoidal approaches."],[src.skull,src.sphenoid]),
      commonFracturesAndInjuries: v(["Sphenoid/skull-base fractures may involve the optic canal, cavernous sinus region or cranial nerve passageways; evaluate associated neurovascular injury."],[src.skull,src.sphenoid]),
      surgicalAnatomy: v(["Transsphenoidal pituitary surgery uses the sphenoid sinus as a corridor; carotid arteries and optic structures require careful localization."],[src.skull,src.sphenoid]),
      physiotherapyRelevance: pending("A bone-specific physiotherapy recommendation is not established by the anatomical sources currently registered; require rehabilitation or clinical outcome evidence before marking verified."),
    },
  }),
  "ax-cran-ethmoid": profile({
    positionAndOrientation: v("Unpaired midline bone at the anterior cranial base, between the orbits; contributes to the roof and lateral walls of the nasal cavity, nasal septum, medial orbital walls and anterior cranial floor.",[src.openstax,src.skull,src.ethmoid]),
    surfacesAndBorders: v(["Cribriform plate forms part of anterior cranial floor","Perpendicular plate descends in the midline to form the superior nasal septum","Paired ethmoidal labyrinths contain ethmoidal air cells and contribute to medial orbital walls"],[src.openstax,src.skull,src.ethmoid]),
    processesFossaeForaminaAndCondyles: v(["Crista galli","Cribriform plate and olfactory foramina","Perpendicular plate","Superior and middle nasal conchae","Ethmoidal air cells","Uncinate process"],[src.openstax,src.skull,src.ethmoid]),
    importantLandmarks: v([{name:"Crista galli",description:"Midline projection for attachment of the falx cerebri.",sourceIds:[src.openstax,src.ethmoid]},{name:"Cribriform plate",description:"Perforated plate transmitting olfactory nerve filaments.",sourceIds:[src.openstax,src.ethmoid]},{name:"Perpendicular plate",description:"Superior bony component of the nasal septum.",sourceIds:[src.openstax,src.ethmoid]}],[src.openstax,src.ethmoid]),
    attachments: {
      muscleAttachments: na("No major skeletal-muscle attachment is conventionally described for the ethmoid bone."),
      ligamentAttachments: na("The falx cerebri is a dural fold, not a ligament; its anterior attachment to the crista galli is retained in the landmark description."),
      articulations: v(["Frontal","Sphenoid","Vomer","Nasal bones","Maxillae","Lacrimal bones","Palatine bones","Inferior nasal conchae"],[src.openstax,src.skull,src.ethmoid]),
      jointNames: v(["Frontoethmoidal, sphenoethmoidal, ethmoidomaxillary, ethmoidolacrimal, ethmoidopalatine and ethmovomerine sutures"],[src.openstax,src.skull,src.ethmoid]),
    },
    nerveRelationships: v(["Olfactory nerve filaments (CN I) pass through the cribriform foramina; these are neural passageways, not sensory innervation of the bone."],[src.openstax,src.skull,src.ethmoid]),
    biomechanicalFunctions: v(["Supports the olfactory region and contributes to nasal airflow passages, septum, orbit and anterior cranial base."],[src.openstax,src.ethmoid]),
    clinical: {
      clinicalAnatomy: v(["Cribriform plate injury may cause anosmia and cerebrospinal fluid rhinorrhea.","Ethmoid air cells and the orbit are separated by a thin lamina papyracea."],[src.skull,src.ethmoid]),
      commonFracturesAndInjuries: v(["Ethmoid and cribriform plate fractures can occur in anterior skull-base trauma; assess for CSF leak, anosmia and orbital injury."],[src.skull,src.ethmoid]),
      surgicalAnatomy: v(["Endoscopic ethmoid surgery requires awareness of the lamina papyracea, skull-base/cribriform plate and anterior ethmoidal artery course."],[src.skull,src.ethmoid]),
      physiotherapyRelevance: pending("A bone-specific physiotherapy recommendation is not established by the anatomical sources currently registered; require rehabilitation or clinical outcome evidence before marking verified."),
    },
  }),
  "ax-face-mandible": profile({
    positionAndOrientation: v("Single U-shaped adult lower-jaw bone with a horizontal body and two vertical rami; the mandibular condyles articulate with the temporal bones at the temporomandibular joints.",[src.openstax,src.mandible]),
    surfacesAndBorders: v(["External body with mental protuberance and mental foramina","Internal body with genial spines and mylohyoid lines","Each ramus has medial and lateral surfaces and anterior/posterior borders"],[src.openstax,src.mandible]),
    processesFossaeForaminaAndCondyles: v(["Alveolar part and dental alveoli","Mandibular foramen and mandibular canal","Mental foramen","Coronoid process","Condylar process and head","Mandibular notch","Mylohyoid groove","Digastric fossae","Sublingual and submandibular fossae"],[src.openstax,src.mandible]),
    importantLandmarks: v([{name:"Mental protuberance",description:"Anterior midline chin prominence.",sourceIds:[src.openstax,src.mandible]},{name:"Mandibular angle",description:"Junction of body and ramus.",sourceIds:[src.openstax,src.mandible]},{name:"Mandibular foramen",description:"Entry to mandibular canal for inferior alveolar neurovascular bundle.",sourceIds:[src.mandible]},{name:"Condylar head",description:"Articulates with the mandibular fossa/articular eminence of temporal bone.",sourceIds:[src.openstax,src.mandible]}],[src.openstax,src.mandible]),
    attachments: {
      muscleAttachments: v(["Masseter inserts on lateral ramus and angle.","Temporalis inserts on coronoid process and anterior ramus.","Medial pterygoid inserts on medial ramus/angle.","Lateral pterygoid inserts on the pterygoid fovea of the condylar neck and has an attachment to the TMJ disc/capsule.","Mylohyoid originates from the mylohyoid line; geniohyoid and genioglossus attach at genial spines; digastric anterior belly attaches at digastric fossa.","Buccinator attaches to the alveolar processes in the molar region."],[src.mandible], "This is a principal attachment list, not an exhaustive catalogue of every small facial or suprahyoid attachment."),
      ligamentAttachments: v(["Sphenomandibular ligament attaches to the lingula/region of the mandibular foramen.","Stylomandibular ligament attaches near the angle of the mandible.","TMJ capsule and lateral temporomandibular ligament attach to the condylar neck."],[src.mandible]),
      articulations: v(["Right and left mandibular condyles articulate with the mandibular fossae and articular eminences of the temporal bones."],[src.openstax,src.mandible]),
      jointNames: v(["Right and left temporomandibular joints (synovial modified hinge/gliding joints)."],[src.openstax,src.mandible]),
    },
    bloodSupply: v(["Inferior alveolar artery (branch of maxillary artery) enters the mandibular foramen and runs in the mandibular canal; mental and incisive branches supply anterior regions. Additional periosteal supply is contributed by surrounding facial and lingual arterial branches."],[src.mandible], "Arterial patterns and collateral contributions vary; do not interpret this as a complete intraosseous vascular map."),
    nerveRelationships: v(["Inferior alveolar nerve (V3) enters the mandibular foramen and traverses the mandibular canal; mental nerve exits the mental foramen.","Lingual nerve lies medial to the mandibular ramus and is at risk in some posterior mandibular procedures."],[src.mandible]),
    biomechanicalFunctions: v(["Provides the lower dental arch and transmits masticatory forces.","Serves as the mobile lever for elevation, depression, protrusion, retrusion and lateral excursion at the TMJs."],[src.openstax,src.mandible]),
    clinical: {
      clinicalAnatomy: v(["Mandibular canal and mental foramen are important landmarks for regional anesthesia, implant planning and fracture assessment.","TMJ dysfunction can affect jaw movement, chewing and associated cervical/orofacial function."],[src.mandible]),
      commonFracturesAndInjuries: v(["Common fracture regions include condylar process, angle, body, symphysis/parasymphysis and ramus; pattern depends on force direction and dentition."],[src.mandible]),
      surgicalAnatomy: v(["Inferior alveolar and lingual nerves, mandibular canal, tooth roots and facial vessels are important in mandibular osteotomy, fixation and dental surgery."],[src.mandible]),
      physiotherapyRelevance: v(["After mandibular fracture treatment, postoperative jaw range-of-motion physiotherapy is used to restore jaw movement and function once fixation and healing status permit."],[src.mandibleRehab], "This is injury- and postoperative-care relevance, not a routine intervention for an intact mandible and not a treatment that accelerates bone union."),
    },
  }),
  "ax-face-maxilla": profile({
    positionAndOrientation: v("Paired pyramidal midface bones; each has a body and frontal, zygomatic, alveolar and palatine processes. The paired maxillae meet at the midline and fuse during development.",[src.openstax,src.maxilla]),
    surfacesAndBorders: v(["Anterior/facial surface with infraorbital foramen and canine fossa","Orbital surface forming much of the floor of the orbit","Infratemporal/posterior surface with maxillary tuberosity","Medial/nasal surface forming part of lateral nasal wall","Alveolar and palatine processes"],[src.openstax,src.maxilla]),
    processesFossaeForaminaAndCondyles: v(["Infraorbital groove, canal and foramen","Maxillary sinus","Alveolar process and dental alveoli","Palatine process","Frontal process","Zygomatic process","Canine fossa","Incisive canal/foramen","Posterior superior alveolar foramina"],[src.openstax,src.maxilla]),
    importantLandmarks: v([{name:"Infraorbital foramen",description:"Exit of infraorbital nerve and vessels.",sourceIds:[src.maxilla]},{name:"Maxillary tuberosity",description:"Posterior prominence behind the last molar; medial pterygoid attachment region.",sourceIds:[src.maxilla]},{name:"Palatine process",description:"Forms the anterior portion of the hard palate.",sourceIds:[src.maxilla]}],[src.openstax,src.maxilla]),
    attachments: {
      muscleAttachments: v(["Nasalis, levator labii superioris alaeque nasi, levator labii superioris and levator anguli oris have origins on maxillary regions described in the source."],[src.maxilla], "Specific origin footprints are summarized; facial muscle attachment anatomy has individual variation."),
      ligamentAttachments: v(["The zygomatic cutaneous ligament originates from periosteum of the maxilla and zygoma and extends toward the dermis along the inferior midface."], [src.zygomaticCutaneousLigament], "Cadaveric dissection evidence describes a shared maxillary and zygomatic origin; this is a facial retaining ligament, not a maxillary joint ligament."),
      articulations: v(["Frontal","Ethmoid","Nasal","Lacrimal","Zygomatic","Palatine","Inferior nasal concha","Vomer"],[src.openstax,src.maxilla]),
      jointNames: v(["Sutures with adjacent facial and cranial bones; median intermaxillary suture between the maxillae (fusion in adult midline)."],[src.openstax,src.maxilla]),
    },
    bloodSupply: v(["Branches of the maxillary artery supply the maxilla and adjacent tissues, including posterior superior alveolar, infraorbital, descending palatine and sphenopalatine branches."],[src.maxilla], "These branches supply associated bone, teeth, sinus and mucosa in regional territories; individual intraosseous dominance varies."),
    nerveRelationships: v(["Maxillary nerve (V2) branches: infraorbital, anterior/middle/posterior superior alveolar, greater palatine and nasopalatine pathways are related to the maxilla and its canals/foramina."],[src.maxilla]),
    biomechanicalFunctions: v(["Forms the upper jaw and supports upper teeth.","Contributes to hard palate, nasal cavity, orbit and midface buttress system; transmits masticatory forces to the cranial skeleton."],[src.openstax,src.maxilla]),
    clinical: {
      clinicalAnatomy: v(["Maxillary sinus floor is close to posterior tooth roots; sinus anatomy and infraorbital neurovascular bundle are important in dental and sinus procedures.","Midface trauma may disrupt mastication, speech and respiration."],[src.maxilla]),
      commonFracturesAndInjuries: v(["Le Fort I, II and III fracture patterns involve the maxilla and adjacent midface structures."],[src.maxilla]),
      surgicalAnatomy: v(["Orthognathic and sinus procedures must protect the infraorbital neurovascular bundle and account for maxillary artery branches and sinus anatomy."],[src.maxilla]),
      physiotherapyRelevance: v(["After maxillary fracture care, patients with restricted mouth opening, particularly following maxillomandibular fixation, may benefit from progressive jaw-mobilization exercises or physiotherapy."],[src.maxillaRehab], "This is fracture-related functional rehabilitation, not a bone-specific exercise for an intact maxilla or a method to accelerate bone healing."),
    },
  }),
  "ax-face-zygomatic": profile({
    positionAndOrientation: v("Paired cheek bones forming the prominence of the cheeks, lateral orbital walls and part of the orbital floor; each zygomatic bone joins the temporal process to form the zygomatic arch.",[src.openstax,src.skull,src.zygomatic]),
    surfacesAndBorders: v(["Lateral/malar surface","Temporal surface","Orbital surface","Frontal, maxillary and temporal processes"],[src.openstax,src.zygomatic]),
    processesFossaeForaminaAndCondyles: v(["Frontal process","Temporal process","Maxillary process","Zygomaticofacial foramen","Zygomaticotemporal foramen"],[src.openstax,src.zygomatic]),
    importantLandmarks: v([{name:"Zygomatic arch",description:"Formed by the temporal process of zygomatic bone and zygomatic process of temporal bone.",sourceIds:[src.openstax,src.zygomatic]},{name:"Malar prominence",description:"Palpable cheek prominence.",sourceIds:[src.openstax,src.zygomatic]}],[src.openstax,src.zygomatic]),
    attachments: {
      muscleAttachments: v(["Masseter originates from the zygomatic arch.","Zygomaticus major and minor arise from the zygomatic bone."],[src.openstax,src.zygomatic], "The masseter origin spans the arch and is not exclusively attached to the zygomatic bone."),
      ligamentAttachments: v([
        "The zygomatic cutaneous ligament originates from the periosteum of the zygoma and maxilla and continues laterally as the zygomatic retaining ligament along the zygomatic arch.",
        "The zygomatic ligament has a bony attachment on the zygoma and extends to the overlying dermis."
      ], [src.zygomaticCutaneousLigament,src.zygomaticLigament], "The named retaining-ligament terminology and extent vary across facial anatomy literature; these are periosteal-to-dermal retaining structures, not joint ligaments."),
      articulations: v(["Frontal","Maxilla","Temporal","Sphenoid"],[src.openstax,src.skull,src.zygomatic]),
      jointNames: v(["Frontozygomatic, zygomaticomaxillary, zygomaticotemporal and sphenozygomatic sutures"],[src.openstax,src.zygomatic]),
    },
    bloodSupply: pending("The cited vascular study directly mapped osseous and periosteal vessels in young pigs and discusses human arterial supply separately; it does not establish a direct human intraosseous arterial map for the zygomatic bone. Retain the periosteal-versus-osseous distinction and obtain human-specific evidence before marking this field verified."),
    nerveRelationships: v(["Zygomaticofacial and zygomaticotemporal nerves (branches of V2 via the zygomatic nerve) pass through corresponding foramina; they supply overlying skin, not the bone."],[src.openstax,src.zygomatic]),
    biomechanicalFunctions: v(["Contributes to lateral orbital protection, cheek contour and zygomatic arch; provides part of the origin for the masseter."],[src.openstax,src.zygomatic]),
    clinical: {
      clinicalAnatomy: v(["Zygomaticomaxillary complex injuries may alter orbital volume, facial width and cheek projection."],[src.skull,src.zygomatic]),
      commonFracturesAndInjuries: v(["Zygomatic arch and zygomaticomaxillary complex fractures are clinically important midface injuries."],[src.skull,src.zygomatic]),
      surgicalAnatomy: v(["Reduction and fixation require attention to orbital walls, infraorbital region and arch alignment."],[src.skull,src.zygomatic]),
      physiotherapyRelevance: v(["After zygomaticomaxillary-complex fracture fixation, physiotherapy may be used to address postoperative trismus and restricted mouth opening."],[src.zygomaticRehab], "This is rehabilitation after a specific fracture and repair; it does not constitute routine physiotherapy for the intact zygomatic bone or direct treatment of bone healing."),
    },
  }),
  "ax-face-nasal": profile({
    positionAndOrientation: v("Paired small, elongated bones forming the bony bridge (upper third) of the nose; they articulate with each other at the midline.",[src.openstax,src.nose]),
    surfacesAndBorders: v(["External convex surface","Internal concave surface","Superior border with frontal bone","Lateral border with frontal process of maxilla","Inferior border with nasal cartilages"],[src.openstax,src.nose]),
    processesFossaeForaminaAndCondyles: v(["Nasal crest/groove along the internal surface; small vascular foramina may occur variably."],[src.nose]),
    importantLandmarks: v([{name:"Nasion",description:"Midline craniometric landmark at the frontonasal suture; not a separate bone feature." ,sourceIds:[src.nose]},{name:"Bony nasal bridge",description:"Framework formed by paired nasal bones and frontal processes of maxillae.",sourceIds:[src.nose]}],[src.openstax,src.nose]),
    attachments: {
      muscleAttachments: v(["Procerus originates from the fascia overlying the nasal bone and upper lateral nasal cartilage, then inserts into skin over the glabella."], [src.nose,src.procerus,src.nasalCavity], "The attachment is a soft-tissue muscle origin at the periosteal/fascial surface; it should not be interpreted as a broad muscular insertion into the nasal bone."),
      ligamentAttachments: na("No distinct named ligament attachment to the nasal bone is established by the reviewed external-nose and nasal-septum references. Fibrous/cartilaginous continuity at the nasal framework is not relabeled as a named ligament."),
      articulations: v(["Opposite nasal bone","Frontal","Ethmoid","Frontal process of maxilla"],[src.openstax,src.nose]),
      jointNames: v(["Internasal, frontonasal, frontomaxillary and nasomaxillary sutures"],[src.nose]),
    },
    nerveRelationships: v([
      "The external nose receives cutaneous sensory branches from the ophthalmic and maxillary divisions of the trigeminal nerve, including supratrochlear, infratrochlear, external nasal and infraorbital branches.",
      "The anterior ethmoidal nerve supplies the anterosuperior nasal cavity; these are regional soft-tissue and mucosal relationships, not direct innervation of the bone."
    ], [src.nasalCavity], "Nerve relationships are recorded for adjacent skin and mucosa; no direct sensory nerve supply to the nasal bone itself is asserted."),
    biomechanicalFunctions: v(["Provides the bony upper framework of the external nose; most external nasal contour also depends on cartilage and soft tissue."],[src.nose]),
    clinical: {
      clinicalAnatomy: v(["Nasal bones are exposed and commonly affected in direct facial trauma; external deformity and nasal airway symptoms require clinical assessment."],[src.nose]),
      commonFracturesAndInjuries: v(["Nasal bone fracture is a common facial fracture; displacement and associated septal injury affect management."],[src.nose]),
      surgicalAnatomy: v(["Closed reduction and rhinoplasty planning require assessment of the bony vault, septum and upper lateral cartilages."],[src.nose]),
      physiotherapyRelevance: pending("A bone-specific physiotherapy recommendation is not established by the anatomical sources currently registered; require rehabilitation or clinical outcome evidence before marking verified."),
    },
  }),
  "ax-face-lacrimal": profile({
    positionAndOrientation: v("Paired thin bones on the anterior part of the medial orbital wall; each lies between the ethmoid and maxilla and contributes to the lacrimal sac fossa.",[src.openstax,src.skull]),
    surfacesAndBorders: v(["Lateral orbital surface with posterior lacrimal crest and lacrimal groove","Medial surface contributes to the lateral wall of the nasal cavity"],[src.openstax]),
    processesFossaeForaminaAndCondyles: v(["Posterior lacrimal crest","Lacrimal groove/fossa for lacrimal sac"],[src.openstax]),
    importantLandmarks: v([{name:"Lacrimal sac fossa",description:"Fossa formed jointly by lacrimal bone and frontal process of maxilla.",sourceIds:[src.openstax]}],[src.openstax]),
    attachments: {
      muscleAttachments: v(["The lacrimal part of orbicularis oculi (Horner muscle) arises from the posterior lacrimal crest and adjacent orbital surface of the lacrimal bone."],[src.orbitalAnatomy], "This is a soft-tissue muscle origin on the lacrimal bone, not a ligament attachment."),
      ligamentAttachments: v(["The deep/posterior layer of the medial palpebral ligament extends from the anterior lacrimal crest of the maxilla to the posterior lacrimal crest of the lacrimal bone, spanning over the lacrimal sac."],[src.medialPalpebralLigament,src.orbitalAnatomy], "The anterior crest is on the maxilla; the posterior crest is on the lacrimal bone. The superficial and deep layers of the ligament have distinct courses."),
      articulations: v(["Frontal process of maxilla","Ethmoid","Frontal","Inferior nasal concha"],[src.openstax]),
      jointNames: v(["Lacrimoethmoidal, lacrimomaxillary, frontolacrimal and lacrimoconchal sutures"],[src.openstax]),
    },
    nerveRelationships: na("No named nerve passes through the lacrimal bone. The nasolacrimal duct is a drainage structure, not a nerve relationship; adjacent medial orbital sensory branches are not established here as direct bony passageways."),
    biomechanicalFunctions: v(["Contributes to the medial orbital wall and bony lacrimal drainage pathway."],[src.openstax]),
    clinical: {
      clinicalAnatomy: v(["Lacrimal sac and nasolacrimal duct anatomy is relevant to tear drainage and dacryocystorhinostomy."],[src.openstax]),
      commonFracturesAndInjuries: variable(["A rare isolated posterior lacrimal crest fracture/avulsion has been reported after high-energy trauma in a child; the case literature does not establish a common isolated lacrimal-bone fracture pattern."], [src.lacrimalAvulsion], "Retained as variable rather than common because the cited publication is a single case report and notes the scarcity of isolated lacrimal-system fracture literature."),
      surgicalAnatomy: v(["Lacrimal fossa and nasolacrimal drainage pathway are key landmarks in lacrimal surgery."],[src.openstax]),
      physiotherapyRelevance: na("No direct physiotherapy intervention is specific to the lacrimal bone."),
    },
  }),
  "ax-face-palatine": profile({
    positionAndOrientation: v("Paired L-shaped bones posterior to the maxillae; horizontal plates form the posterior quarter of the hard palate, while perpendicular plates contribute to the lateral nasal walls and medial orbital walls.",[src.openstax,src.skull]),
    surfacesAndBorders: v(["Horizontal plate with nasal and oral surfaces","Perpendicular plate with nasal and maxillary surfaces","Pyramidal process between the pterygoid plates"],[src.openstax]),
    processesFossaeForaminaAndCondyles: v(["Horizontal plate","Perpendicular plate","Pyramidal process","Orbital process","Sphenoidal process","Greater and lesser palatine foramina/canals","Sphenopalatine notch"],[src.openstax]),
    importantLandmarks: v([{name:"Horizontal plate",description:"Forms posterior quarter of hard palate.",sourceIds:[src.openstax]},{name:"Greater palatine foramen",description:"Exit for greater palatine neurovascular bundle.",sourceIds:[src.openstax]}],[src.openstax]),
    attachments: {
      muscleAttachments: v(["Palatopharyngeus arises from the hard palate and palatine aponeurosis; the palatine bone contributes the posterior part of the hard palate."], [src.nasalCavity,src.palate], "The source describes a shared hard-palate origin and does not define a discrete enthesis exclusively on the palatine bone. Tensor veli palatini originates from the sphenoid, not the palatine bone."),
      ligamentAttachments: na("No named ligament attachment specific to the palatine bone is established in the reviewed palate references. The palatine aponeurosis is an aponeurosis, not a ligament, and the pterygoid hamulus belongs to the sphenoid bone."),
      articulations: v(["Maxilla","Sphenoid","Ethmoid","Vomer","Inferior nasal concha","Opposite palatine bone"],[src.openstax,src.skull]),
      jointNames: v(["Interpalatine and palatomaxillary sutures; sphenopalatine, ethmoidopalatine, vomeropalatine and conchopalatine sutures"],[src.openstax]),
    },
    nerveRelationships: v(["Greater and lesser palatine nerves and vessels pass through the palatine canals/foramina; nasopalatine nerve relates to the incisive canal anteriorly."],[src.openstax]),
    biomechanicalFunctions: v(["Forms the posterior hard palate, separates oral and nasal cavities, and contributes to the lateral nasal wall and orbit."],[src.openstax]),
    clinical: {
      clinicalAnatomy: v(["Palatine foramina are important landmarks for palatal anesthesia and neurovascular protection."],[src.openstax]),
      commonFracturesAndInjuries: variable(["An isolated palatine bone fracture has been reported in a child after a penetrating impalement injury to the hard palate; this is an atypical case report, not evidence of a common fracture pattern."], [src.palatineFracture], "Retained as variable because the source documents a single unusual penetrating injury rather than population-level fracture patterns."),
      surgicalAnatomy: v(["Palatal procedures must protect greater palatine neurovascular bundle and account for the hard-palate bony framework."],[src.openstax]),
      physiotherapyRelevance: pending("A bone-specific physiotherapy recommendation is not established by the anatomical sources currently registered; require rehabilitation or clinical outcome evidence before marking verified."),
    },
  }),
  "ax-face-vomer": profile({
    positionAndOrientation: v("Unpaired thin midline bone forming the posteroinferior portion of the bony nasal septum; it articulates superiorly with the sphenoid and ethmoid and inferiorly with the maxillary/palatine crests.",[src.openstax,src.skull]),
    surfacesAndBorders: v(["Two lateral surfaces forming part of the nasal septum","Superior alae embrace the rostrum of the sphenoid","Inferior border rests on the nasal crests of maxilla and palatine"],[src.openstax]),
    processesFossaeForaminaAndCondyles: v(["Alae of vomer","Superior sphenoidal border","Inferior border","Posterior free border of nasal septum"],[src.openstax]),
    importantLandmarks: v([{name:"Vomer",description:"Posteroinferior bony nasal septum, distinguishable from the superior perpendicular plate of ethmoid.",sourceIds:[src.openstax]}],[src.openstax]),
    attachments: {
      muscleAttachments: na("No major skeletal-muscle attachment is conventionally described for the vomer."),
      ligamentAttachments: na("No named ligament attachment to the vomer is established in the reviewed nasal-septum reference. The septal cartilage and vomer are joined within the osteocartilaginous septum; this fibrous/cartilaginous continuity is not classified as a named ligament."),
      articulations: v(["Sphenoid","Ethmoid","Right and left maxillae","Right and left palatine bones"],[src.openstax,src.skull]),
      jointNames: v(["Sphenoidovomerine, ethmoidovomerine, vomeromaxillary and vomeropalatine sutures"],[src.openstax]),
    },
    nerveRelationships: v(["The nasopalatine nerve (V2) traverses the nasal septum from posterior to anterior and supplies posterior-inferior septal mucosa before passing toward the incisive canal."], [src.nasalCavity], "This is a relationship to septal mucosa and a nearby passageway, not direct innervation of the vomer."),
    biomechanicalFunctions: v(["Provides the posteroinferior bony support of the nasal septum and helps separate the nasal cavities."],[src.openstax]),
    clinical: {
      clinicalAnatomy: v(["Septal deviation may involve the vomer, perpendicular plate of ethmoid and septal cartilage; the deviation is not necessarily isolated to one component."],[src.openstax]),
      commonFracturesAndInjuries: pending("Isolated vomer fracture patterns are not sufficiently documented in the sources reviewed."),
      surgicalAnatomy: v(["Septoplasty and related nasal procedures require identification of the vomer, perpendicular plate and septal cartilage."],[src.openstax]),
      physiotherapyRelevance: na("No direct physiotherapy intervention is specific to the vomer."),
    },
  }),
  "ax-face-inferior-concha": profile({
    positionAndOrientation: v("Paired independent curved bones projecting from the lateral walls of the nasal cavity; each lies inferior to the middle nasal concha, which is part of the ethmoid bone.",[src.openstax,src.skull]),
    surfacesAndBorders: v(["Medial surface faces the nasal septum and airway","Lateral surface faces the inferior nasal meatus","Superior border articulates with maxilla, lacrimal, ethmoid and palatine regions"],[src.openstax]),
    processesFossaeForaminaAndCondyles: v(["Lacrimal process","Ethmoidal process","Maxillary process","Inferior nasal meatus beneath the concha"],[src.openstax]),
    importantLandmarks: v([{name:"Inferior nasal meatus",description:"Air passage beneath the inferior nasal concha; nasolacrimal duct opens into this region.",sourceIds:[src.openstax]}],[src.openstax]),
    attachments: {
      muscleAttachments: na("No major skeletal-muscle attachment is conventionally described for the inferior nasal concha."),
      ligamentAttachments: na("No named ligament attachment to the inferior nasal concha is established in the reviewed nasal-cavity references. Mucoperiosteal attachment is not classified as a ligament."),
      articulations: v(["Maxilla","Lacrimal","Ethmoid","Palatine"],[src.openstax]),
      jointNames: v(["Conchomaxillary, concholacrimal, conchoethmoidal and conchopalatine sutures"],[src.openstax]),
    },
    bloodSupply: variable(["The posterior lateral nasal branch of the sphenopalatine artery gives inferior conchal branches; anastomoses with anterior ethmoidal and lateral nasal arterial branches have been demonstrated in cadaveric study."], [src.conchaBloodSupply,src.nasalConcha], "Arterial branching and anastomoses vary. The evidence describes the inferior turbinate/lateral nasal wall vascular bed and should not be read as a complete bone-only intraosseous map."),
    nerveRelationships: v(["Nasal mucosa over the concha receives sensory and autonomic innervation from branches of V1/V2 and pterygopalatine pathways; this is mucosal innervation, not direct innervation of the bone."],[src.openstax,src.nasalCavity]),
    biomechanicalFunctions: v(["Increases nasal cavity surface area and contributes to conditioning of inspired air through the mucosal turbinate system."],[src.openstax]),
    clinical: {
      clinicalAnatomy: v(["Inferior turbinate hypertrophy can contribute to nasal airway obstruction; mucosal and bony components should be distinguished."],[src.openstax]),
      commonFracturesAndInjuries: pending("Isolated inferior nasal concha fractures are uncommon and require additional specialist literature review."),
      surgicalAnatomy: v(["Turbinate reduction procedures must preserve adequate mucosa and avoid excessive tissue removal."],[src.openstax]),
      physiotherapyRelevance: na("No direct physiotherapy intervention is specific to the inferior nasal concha."),
    },
  }),
};

export const SKULL_STAGE_1_SOURCE_IDS = Object.values(src);

export const SKULL_STAGE_1_SOURCES: BoneSource[] = [
  { id: src.temporalRegion, title: "Anatomy, Head and Neck: Temporal Region", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK482497/", scope: "Temporal fossa and temporal bone regional anatomy; used only for broad regional muscle-attachment context." },
  { id: src.styloid, title: "Anatomy, Head and Neck: Styloid Process", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK540975/", scope: "Temporal styloid process muscle origins, stylohyoid and stylomandibular ligament attachments, adjacent neurovascular structures." },
  { id: src.scm, title: "Anatomy, Head and Neck: Sternocleidomastoid Muscle", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK532881/", scope: "Sternocleidomastoid insertion on the mastoid process and superior nuchal line." },
  { id: src.digastric, title: "Anatomy, Head and Neck: Digastric Muscle", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK544352/", scope: "Posterior belly of digastric attachment at the mastoid notch of the temporal bone." },
  { id: src.nasalCavity, title: "Anatomy, Head and Neck: Nasal Cavity", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK544232/", scope: "Nasal septum osteocartilaginous attachments, vomer and concha relationships, nasal arterial and nerve pathways, and nasal muscle origins." },
  { id: src.procerus, title: "Anatomy, Head and Neck: Procerus Muscle", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK534763/", scope: "Procerus origin near the nasal bone and upper lateral cartilage and insertion into glabellar skin." },
  { id: src.palate, title: "Anatomy, Head and Neck: Palate", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK557817/", scope: "Soft-palate muscle origins and insertions and relationship of palatopharyngeus to the hard palate." },
  { id: src.zygomaticCutaneousLigament, title: "Clarifying the Anatomy of the Zygomatic Cutaneous Ligament: Its Application in Midface Rejuvenation", publisher: "Plastic and Reconstructive Surgery, 2022; PubMed PMID 35077411", url: "https://pubmed.ncbi.nlm.nih.gov/35077411/", scope: "Cadaveric evidence for zygomatic cutaneous ligament origin from maxillary and zygomatic periosteum." },
  { id: src.zygomaticLigament, title: "Anatomy and tensile strength of the zygomatic ligament", publisher: "Journal of Craniofacial Surgery (Lippincott Williams & Wilkins), 2011; PubMed PMID 21959445", url: "https://pubmed.ncbi.nlm.nih.gov/21959445/", scope: "Cadaveric evidence of the zygomatic ligament bony attachment on the zygoma and periosteum-to-dermis course." },
  { id: src.lacrimalAvulsion, title: "Traumatic Telecanthus and Posterior Lacrimal Crest Avulsion in a Six-Year-Old Child", publisher: "Journal of Craniofacial Surgery, 2019; PubMed PMID 31490433", url: "https://pubmed.ncbi.nlm.nih.gov/31490433/", scope: "Rare isolated posterior lacrimal crest fracture/avulsion case and literature review; not a common fracture pattern." },
  { id: src.palatineFracture, title: "Surgical Treatment of Exclusive Palatine Bone Fracture in Child after Impalement: A Case Report", publisher: "Open Access Library Journal, 2022; DOI 10.4236/oalib.1109153", url: "https://doi.org/10.4236/oalib.1109153", scope: "Single atypical pediatric penetrating injury with isolated palatine bone fracture." },
  { id: src.conchaBloodSupply, title: "The blood supply of the inferior nasal concha (turbinate): a cadaveric anatomical study", publisher: "Anatomical Science International, 2021; PMID 32514849", url: "https://pubmed.ncbi.nlm.nih.gov/32514849/", scope: "Cadaveric inferior turbinate arterial branches and anastomoses." },
  { id: src.nasalConcha, title: "Anatomy, Head and Neck: Nasal Concha", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK546636/", scope: "Inferior nasal turbinate arterial supply and anatomy." },
  { id: src.medialPalpebralLigament, title: "Location and tension of the medial palpebral ligament", publisher: "Journal of Craniofacial Surgery (Lippincott Williams & Wilkins), 2013; PubMed PMID 24220420", url: "https://pubmed.ncbi.nlm.nih.gov/24220420/", scope: "Cadaveric evidence describing superficial and deep layers of the medial palpebral ligament, with the deep layer extending from anterior to posterior lacrimal crest." },
  { id: src.orbitalAnatomy, title: "Orbital Anatomy: Anatomical Relationships of Surrounding Structures", publisher: "Journal of Neurological Surgery Part B: Skull Base, 2020; PubMed PMID 33072475; PMCID PMC7561451", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7561451/", scope: "Orbital anatomy review describing the lacrimal part of orbicularis oculi attachment to the posterior lacrimal crest and adjacent lacrimal bone surface." },
  { id: src.calvarialVascularization, title: "SP30. Vascularization of Calvarial Bones by Maxillary Artery", publisher: "Plastic and Reconstructive Surgery Global Open, 2023; PSRC 2023 meeting abstract; PMCID PMC10194608", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10194608/", scope: "Five-cadaver injection study identifying maxillary-artery-derived periosteal supply to frontal, temporal and sphenoid calvarial bones; distinguishes periosteal from diploic territories." },
  { id: src.frontalVascular, title: "Frontal Bone", publisher: "Elsevier Complete Anatomy; anatomical summary referencing Gray’s Anatomy", url: "https://www.elsevier.com/resources/anatomy/skeletal-system/axial-skeleton/frontal-bone/20545", scope: "Reference-level arterial supply of the frontal bone, listed as middle meningeal artery." },
  { id: src.parietalVascular, title: "Parietal Bone", publisher: "Elsevier Complete Anatomy; anatomical summary referencing Gray’s Anatomy", url: "https://www.elsevier.com/resources/anatomy/skeletal-system/axial-skeleton/parietal-bone/20161", scope: "Reference-level arterial supply of the parietal bone, listed as middle meningeal artery." },
  { id: src.temporalVascular, title: "Temporal Bone", publisher: "Elsevier Complete Anatomy; anatomical summary referencing Gray’s Anatomy", url: "https://www.elsevier.com/resources/anatomy/skeletal-system/axial-skeleton/temporal-bone/21461", scope: "Reference-level arterial supply of the temporal bone, listed as middle meningeal, posterior auricular and stylomastoid arteries." },
  { id: src.sphenoidVascular, title: "Sphenoid Bone", publisher: "Elsevier Complete Anatomy; anatomical summary referencing Gray’s Anatomy", url: "https://www.elsevier.com/resources/anatomy/skeletal-system/axial-skeleton/sphenoid-bone/16931", scope: "Reference-level arterial supply of the sphenoid bone, listing middle meningeal and internal carotid arteries; used here only for the middle meningeal contribution." },
  { id: src.zygomaticVascular, title: "The Periosteum of the Zygomatic Arch: Vascularization and Growth", publisher: "The Anatomical Record, 2016; 299(12):1661–1670; PubMed PMID 27870350", url: "https://pubmed.ncbi.nlm.nih.gov/27870350/", scope: "Cadaveric vascular study of the juvenile pig zygomatic arch, demonstrating separation of osseous and periosteal vascular territories; it is not a direct human intraosseous supply study." },
  { id: src.mandibleRehab, title: "Applications of Maxillomandibular Fixation, Occlusal Guidance, and Jaw Physiotherapy in the Management of Fractures of the Mandible", publisher: "Otolaryngologic Clinics of North America, 2023; 56(6):1113–1123; PubMed PMID 37659861", url: "https://pubmed.ncbi.nlm.nih.gov/37659861/", scope: "Review describing postoperative jaw range-of-motion physiotherapy as part of functional recovery after mandibular fracture treatment." },
  { id: src.maxillaRehab, title: "Maxillary Fracture", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK562162/", scope: "Rehabilitation and follow-up after maxillary fracture; progressive jaw mobilization for restricted mouth opening, particularly after maxillomandibular fixation." },
  { id: src.zygomaticRehab, title: "Zygomatic Arch Fracture", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK549898/", scope: "Postoperative care after zygomatic arch fracture; rehabilitation measures for trismus and restricted mouth opening." },
  { id: src.temporalRehab, title: "Acute Management of Temporal Bone Fractures", publisher: "ENT UK Clinical Guideline", url: "https://www.entuk.org/_userfiles/pages/files/guidelines/Acute%20management%20of%20temporal%20bone%20fractures.pdf", scope: "Guideline recommending early vestibular rehabilitation when temporal bone fracture is associated with vertigo." },
  { id: src.openstax, title: "7.2 The Skull", publisher: "OpenStax, Anatomy and Physiology 2e", url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/7-2-the-skull", scope: "Skull divisions, 22-bone inventory, gross anatomy, sutures, cranial fossae, major foramina, facial bones, nasal septum and conchae." },
  { id: src.skull, title: "Anatomy, Head and Neck: Skull", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK499834/", scope: "Cranial vault and base, sutures, pterion, cranial fossae, skull-base foramina and broad skull vascular relationships." },
  { id: src.frontal, title: "Anatomy, Head and Neck: Frontal Bone", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK535424/", scope: "Frontal bone structure, landmarks, frontal sinus and clinical/surgical relationships." },
  { id: src.mandible, title: "Anatomy, Head and Neck, Mandible", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK532292/", scope: "Mandibular structure, muscle and ligament attachments, neurovascular relationships, fractures and clinical anatomy." },
  { id: src.maxilla, title: "Anatomy, Head and Neck, Maxilla", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK538527/", scope: "Maxillary surfaces, processes, sinus, blood supply, nerve relationships, muscle origins, fractures and surgical anatomy." },
  { id: src.nose, title: "Anatomy, Head and Neck: Nose Bones", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK541117/", scope: "External nasal bony framework, nasal bone anatomy and clinical/surgical relevance." },
  { id: src.occipital, title: "Anatomy, Head and Neck: Occipital Bone, Artery, Vein, and Nerve", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK541093/", scope: "Occipital bone landmarks, muscular and ligament attachments, craniovertebral articulations, neurovascular passageways and regional vascular anatomy." },
  { id: src.sphenoid, title: "Anatomy, Sphenoid Bone", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK544308/", scope: "Sphenoid structure, articulations, intrinsic ligaments, muscle attachments, foramina, neurovascular passageways and transsphenoidal surgical anatomy." },
  { id: src.ethmoid, title: "Anatomy, Head and Neck: Ethmoid Bone", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK544328/", scope: "Ethmoid structure, orbital and nasal relationships, arterial and nerve pathways, sinus anatomy and endoscopic surgical risk." },
  { id: src.zygomatic, title: "Anatomy, Head and Neck: Zygomatic", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK544257/", scope: "Zygomatic structure, muscle relationships, facial bone vascular and nerve relationships, fractures and surgical considerations." },
  { id: src.corrugator, title: "Anatomy, Head and Neck, Eye Corrugator Muscle", publisher: "StatPearls / NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK542280/", scope: "Corrugator supercilii origin from the medial supraorbital ridge of the frontal bone and insertion into eyebrow dermis." },
];

export function applySkullStageOneResearch(records: BoneRecord[]): { researchedRecords: number; pendingFields: number } {
  const stageIds = new Set(Object.keys(profiles));
  const stageRecords = records.filter((bone) => {
    const baseId = bone.id.replace(/-(L|R)$/, "");
    return stageIds.has(baseId);
  });
  for (const bone of stageRecords) {
    const baseId = bone.id.replace(/-(L|R)$/, "");
    const details = profiles[baseId];
    if (!details) continue;
    bone.details = structuredClone(details);
    bone.sourceIds = [...new Set([...bone.sourceIds, ...SKULL_STAGE_1_SOURCE_IDS.filter((id) => {
      const fieldSources = Object.values(details).flatMap((entry) => {
        if (!entry || typeof entry !== "object" || !("status" in entry)) return [];
        return (entry as ResearchField<unknown>).sourceIds ?? [];
      });
      const nested = [
        ...details.attachments.muscleAttachments.sourceIds ?? [],
        ...details.attachments.ligamentAttachments.sourceIds ?? [],
        ...details.attachments.articulations.sourceIds ?? [],
        ...details.attachments.jointNames.sourceIds ?? [],
        ...details.clinical.clinicalAnatomy.sourceIds ?? [],
        ...details.clinical.commonFracturesAndInjuries.sourceIds ?? [],
        ...details.clinical.surgicalAnatomy.sourceIds ?? [],
        ...details.clinical.physiotherapyRelevance.sourceIds ?? [],
      ];
      return fieldSources.includes(id) || nested.includes(id);
    })])];
  }
  const pendingFields = stageRecords.reduce((count, bone) => {
    const fields = [
      bone.details.positionAndOrientation, bone.details.surfacesAndBorders,
      bone.details.processesFossaeForaminaAndCondyles, bone.details.importantLandmarks,
      bone.details.attachments.muscleAttachments, bone.details.attachments.ligamentAttachments,
      bone.details.attachments.articulations, bone.details.attachments.jointNames,
      bone.details.bloodSupply, bone.details.nerveRelationships, bone.details.biomechanicalFunctions,
      bone.details.clinical.clinicalAnatomy, bone.details.clinical.commonFracturesAndInjuries,
      bone.details.clinical.surgicalAnatomy, bone.details.clinical.physiotherapyRelevance,
    ];
    return count + fields.filter((field) => field.status === "not-yet-researched").length;
  }, 0);
  return { researchedRecords: stageRecords.length, pendingFields };
}
