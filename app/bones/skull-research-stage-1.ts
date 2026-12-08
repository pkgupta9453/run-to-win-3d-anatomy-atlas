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
  bodyParts3d: "bodyparts3d-4-0-atlas",
};


/**
 * Landmark-level curation for the 33 distinct named entries in the skull profiles.
 * Entries deliberately distinguish true bone landmarks from composite regions and adjacent spaces.
 * Every attachment below is included only where the cited source supports a direct attachment.
 */
const LANDMARK_METADATA: Record<string, {
  latinName?: string;
  category: import("./types").LandmarkCategory;
  boneSurfaceOrRegion: string;
  exactLocation: string;
  anatomicalOrientation: string;
  relatedStructures: string[];
  muscleAttachments?: string[];
  tendonAttachments?: string[];
  fascialAttachments?: string[];
  retinacularAttachments?: string[];
  duralAttachments?: string[];
  ligamentAttachments?: string[];
  articulations?: string[];
  clinicalSignificance: string;
  verificationStatus: import("./types").ResearchStatus;
  verificationNote?: string;
}> = {
  "Glabella": {
    latinName: "Glabella",
    category: "surface",
    boneSurfaceOrRegion: "External squamous part of frontal bone",
    exactLocation: "Midline smooth area of the frontal squama between the right and left superciliary arches, superior to the nasion",
    anatomicalOrientation: "Anterior, midline; lies between the orbital roofs",
    relatedStructures: ["Superciliary arches", "Nasion", "Frontal sinus (deep to the brow region)"],
    clinicalSignificance: "Surface craniometric landmark used in craniofacial examination and anthropometry",
    verificationStatus: "verified",
  },
  "Supraorbital margin and notch/foramen": {
    latinName: "Margo supraorbitalis; incisura supraorbitalis / foramen supraorbitale",
    category: "border",
    boneSurfaceOrRegion: "Orbital part of frontal bone, at its anterior boundary",
    exactLocation: "Sharp superior boundary of the orbit; the supraorbital notch or foramen is usually near the junction of the medial and middle thirds, with position and form varying",
    anatomicalOrientation: "Anterior orbital rim; the notch/foramen opens from the orbital surface toward the forehead",
    relatedStructures: ["Supraorbital nerve", "Supraorbital artery and vein", "Frontal nerve"],
    
    clinicalSignificance: "Landmark for supraorbital nerve block and sensory examination; notch-versus-foramen morphology varies",
    verificationStatus: "variable",
    verificationNote: "The margin is constant, but the neurovascular passage may be a notch or a complete foramen and its position varies.",
  },
  "Frontal sinus": {
    latinName: "Sinus frontalis",
    category: "sinus",
    boneSurfaceOrRegion: "Within the frontal bone, usually extending above the medial orbital region",
    exactLocation: "Paired, often asymmetric air spaces within the frontal bone between its external and internal tables, commonly posterior to the superciliary arches",
    anatomicalOrientation: "Anterior cranial wall; right and left sinuses are separated by a variable septum",
    relatedStructures: ["Frontal recess", "Ethmoidal air cells", "Orbit", "Anterior cranial fossa"],
    clinicalSignificance: "Sinus size, septation and drainage anatomy vary; relevant to frontal sinusitis, frontal sinus fracture and endoscopic or open sinus surgery",
    verificationStatus: "variable",
    verificationNote: "Presence, size, septation and extension are highly variable; the entry describes the typical region rather than a fixed bilateral cavity.",
  },
  "Parietal eminence": {
    latinName: "Tuber parietale",
    category: "surface",
    boneSurfaceOrRegion: "External surface of parietal squama",
    exactLocation: "Rounded prominence near the center of the external convex surface of each parietal bone",
    anatomicalOrientation: "Superolateral cranial vault; convex external surface",
    relatedStructures: ["Parietal bossing", "Temporal lines"],
    clinicalSignificance: "Palpable and craniometric surface feature; prominence varies between individuals",
    verificationStatus: "verified",
  },
  "Temporal lines": {
    latinName: "Lineae temporales superior et inferior",
    category: "line",
    boneSurfaceOrRegion: "External surface of parietal bone, continuing across adjacent frontal bone",
    exactLocation: "Curved superior and inferior arcs on the lateral calvaria; the superior temporal line marks temporal fascia attachment and the inferior temporal line marks the superior limit of temporalis origin",
    anatomicalOrientation: "Arcuate lines on the superolateral external surface, above the zygomatic arch",
    relatedStructures: ["Temporal fascia", "Temporalis muscle", "Temporal fossa"],
    muscleAttachments: ["Temporalis originates from the floor of the temporal fossa inferior to the inferior temporal line; the origin is regional and spans multiple bones"],
    fascialAttachments: ["Temporal fascia attaches along the superior temporal line"],
    clinicalSignificance: "Surface boundary for temporal fascia and temporalis origin; do not interpret either line as an isolated muscle enthesis",
    verificationStatus: "verified",
    verificationNote: "The temporalis origin is a broad multi-bone temporal-fossa origin, not an attachment exclusive to the parietal bone.",
  },
  "Mastoid process": {
    latinName: "Processus mastoideus",
    category: "process",
    boneSurfaceOrRegion: "Mastoid part of temporal bone",
    exactLocation: "Conical projection from the inferior aspect of the mastoid part, posterior to the external acoustic meatus and posteroinferior to the auricle",
    anatomicalOrientation: "Inferior and posterolateral projection",
    relatedStructures: ["Mastoid air cells", "Mastoid notch (digastric groove)", "Occipital bone"],
    muscleAttachments: ["Sternocleidomastoid inserts on the lateral surface of the mastoid process"],
    clinicalSignificance: "Palpable attachment landmark; mastoid air cells and nearby sigmoid sinus are relevant to mastoid surgery and temporal bone trauma",
    verificationStatus: "verified",
  },
  "Zygomatic process": {
    latinName: "Processus zygomaticus ossis temporalis",
    category: "process",
    boneSurfaceOrRegion: "Squamous part of temporal bone",
    exactLocation: "Anteriorly projecting process from the squamous temporal bone; its anterior end joins the temporal process of the zygomatic bone",
    anatomicalOrientation: "Projects anteriorly from the lateral skull to form the posterior segment of the zygomatic arch",
    relatedStructures: ["Temporal process of zygomatic bone", "Zygomatic arch", "Masseter muscle"],
    
    articulations: ["Joins the temporal process of the zygomatic bone at the zygomaticotemporal junction"],
    clinicalSignificance: "Part of the zygomatic arch; relevant to arch fractures and the origin region of masseter",
    verificationStatus: "verified",
    verificationNote: "Masseter attachment is described for the composite zygomatic arch, not assigned exclusively to the temporal component.",
  },
  "Mandibular fossa": {
    latinName: "Fossa mandibularis",
    category: "fossa",
    boneSurfaceOrRegion: "Inferior surface of squamous part of temporal bone",
    exactLocation: "Depression on the inferior aspect of the temporal squama, anterior to the external acoustic meatus and posterior to the articular tubercle",
    anatomicalOrientation: "Inferior-facing articular surface at the skull base",
    relatedStructures: ["Articular tubercle", "Articular disc", "Capsule of temporomandibular joint", "Mandibular condyle"],
    articulations: ["Mandibular condyle through the fibrocartilaginous articular disc at the temporomandibular joint"],
    clinicalSignificance: "Forms the temporal component of the temporomandibular joint; articular surface relationships are important in internal derangement and degenerative disease",
    verificationStatus: "verified",
  },
  "External occipital protuberance": {
    latinName: "Protuberantia occipitalis externa",
    category: "process",
    boneSurfaceOrRegion: "External surface of occipital squama",
    exactLocation: "Midline palpable prominence on the posterior external surface of the occipital squama, near the junction of the superior nuchal lines",
    anatomicalOrientation: "Posterior midline; external occipital surface",
    relatedStructures: ["Superior nuchal lines", "External occipital crest", "Nuchal ligament"],
    muscleAttachments: ["Trapezius attaches to the external occipital protuberance and medial part of the superior nuchal line"],
    ligamentAttachments: ["Nuchal ligament attaches to the external occipital protuberance and adjacent medial nuchal region"],
    clinicalSignificance: "Palpable midline landmark and attachment site for trapezius and nuchal ligament",
    verificationStatus: "verified",
  },
  "Occipital condyles": {
    latinName: "Condyli occipitales",
    category: "condyle",
    boneSurfaceOrRegion: "Right and left lateral parts of occipital bone bordering the foramen magnum",
    exactLocation: "Paired oval convex articular surfaces on the inferior surface of the lateral parts of the occipital bone, anterolateral to the foramen magnum",
    anatomicalOrientation: "Inferior-facing surfaces directed inferolaterally",
    relatedStructures: ["Hypoglossal canal", "Foramen magnum", "Alar ligaments", "Atlas superior articular facets"],
    ligamentAttachments: ["Alar ligaments attach to the medial aspects of the occipital condylar regions; exact attachment descriptions vary by source and should not be confused with the atlanto-occipital capsule"],
    articulations: ["Superior articular facets of the lateral masses of atlas (C1), forming the atlanto-occipital joints"],
    clinicalSignificance: "Critical craniovertebral articular surfaces; fractures or malalignment may compromise craniocervical stability and adjacent neurovascular structures",
    verificationStatus: "verified",
  },
  "Foramen magnum": {
    latinName: "Foramen magnum",
    category: "foramen",
    boneSurfaceOrRegion: "Central opening in the basal occipital bone, bounded by its basilar, lateral and squamous parts",
    exactLocation: "Large midline opening in the inferior skull base, posterior to the clivus and between the occipital condyles",
    anatomicalOrientation: "Cranial-to-vertebral canal passage at the craniovertebral junction",
    relatedStructures: ["Medulla oblongata and spinal cord", "Meninges", "Vertebral arteries", "Anterior and posterior spinal arteries", "Spinal roots of accessory nerve", "Tectorial membrane and alar ligaments at its margins"],
    clinicalSignificance: "Foramen magnum stenosis, tonsillar herniation and basilar invagination can threaten the cervicomedullary junction",
    verificationStatus: "verified",
    verificationNote: "A neurovascular passage, not a direct nerve or muscle attachment site.",
  },
  "Sella turcica": {
    latinName: "Sella turcica",
    category: "fossa",
    boneSurfaceOrRegion: "Superior surface of body of sphenoid",
    exactLocation: "Saddle-shaped depression on the superior sphenoid body; its central hypophyseal fossa is bounded anteriorly by the tuberculum sellae and posteriorly by the dorsum sellae",
    anatomicalOrientation: "Midline superior cranial base, within the middle cranial fossa",
    relatedStructures: ["Hypophyseal fossa", "Pituitary gland", "Tuberculum sellae", "Dorsum sellae", "Optic chiasm"],
    clinicalSignificance: "Key radiological and surgical landmark for pituitary lesions and transsphenoidal approaches",
    verificationStatus: "verified",
  },
  "Pterygoid plates": {
    latinName: "Laminae processus pterygoidei",
    category: "plate",
    boneSurfaceOrRegion: "Inferior projections from the junction of sphenoid body and greater wings",
    exactLocation: "Paired medial and lateral vertical plates descending from the sphenoid at the posterolateral nasal cavity; the pterygoid fossa lies between them",
    anatomicalOrientation: "Inferiorly directed plates, medial and lateral to the pterygoid fossa",
    relatedStructures: ["Pterygoid fossa", "Pterygoid hamulus", "Medial and lateral pterygoid muscles", "Pharyngeal wall"],
    muscleAttachments: ["Medial pterygoid takes origin in part from the medial surface of the lateral pterygoid plate; lateral pterygoid takes origin in part from the lateral surface of the lateral pterygoid plate"],
    clinicalSignificance: "Pterygoid plate fractures may indicate substantial midfacial trauma; plates are important landmarks in Le Fort fracture classification",
    verificationStatus: "verified",
    verificationNote: "The muscle attachments refer specifically to surfaces of the lateral pterygoid plate; the medial plate is not assigned these origins.",
  },
  "Optic canal and superior orbital fissure": {
    category: "foramen",
    boneSurfaceOrRegion: "Sphenoid body and lesser wing (optic canal); interval between greater and lesser wings (superior orbital fissure)",
    exactLocation: "Optic canal lies at the root of the lesser wing, posteromedial to the superior orbital fissure; the fissure is the cleft between the greater and lesser wings",
    anatomicalOrientation: "Both open from the middle cranial fossa into the orbit",
    relatedStructures: ["Optic nerve and ophthalmic artery (optic canal)", "Oculomotor, trochlear, abducens and ophthalmic division of trigeminal nerves (superior orbital fissure)", "Ophthalmic veins"],
    clinicalSignificance: "Lesions, fractures or inflammation involving either passage can produce visual loss, ophthalmoplegia or orbital apex syndromes",
    verificationStatus: "verified",
    verificationNote: "Two distinct openings are grouped in the legacy label; future data normalization may split them into separate landmark records.",
  },
  "Crista galli": {
    latinName: "Crista galli",
    category: "crest",
    boneSurfaceOrRegion: "Superior surface of ethmoid cribriform plate",
    exactLocation: "Midline vertical projection rising from the superior surface of the cribriform plate into the anterior cranial fossa",
    anatomicalOrientation: "Superiorly projecting midline process",
    relatedStructures: ["Falx cerebri", "Cribriform plate", "Anterior cranial fossa"],
    duralAttachments: ["Falx cerebri attaches to the crista galli"],
    clinicalSignificance: "Landmark for anterior cranial fossa and endoscopic skull-base surgery; crista galli fractures can accompany anterior skull-base trauma",
    verificationStatus: "verified",
    verificationNote: "Falx cerebri is a dural fold, not a skeletal ligament; it is classified separately as a dural attachment.",
  },
  "Cribriform plate": {
    latinName: "Lamina cribrosa ossis ethmoidalis",
    category: "plate",
    boneSurfaceOrRegion: "Horizontal part of ethmoid bone between the crista galli and lateral ethmoidal masses",
    exactLocation: "Perforated horizontal plate forming the roof of the nasal cavity and floor of the anterior cranial fossa",
    anatomicalOrientation: "Horizontal plate; olfactory foramina traverse it vertically between nasal cavity and anterior cranial fossa",
    relatedStructures: ["Olfactory nerve filaments", "Olfactory bulbs", "Crista galli", "Ethmoidal labyrinth"],
    clinicalSignificance: "Thin plate vulnerable in anterior skull-base trauma; fracture may cause cerebrospinal fluid rhinorrhea and anosmia",
    verificationStatus: "verified",
    verificationNote: "Olfactory filaments pass through the foramina; this is a passage relationship, not innervation of the ethmoid bone.",
  },
  "Perpendicular plate": {
    latinName: "Lamina perpendicularis ossis ethmoidalis",
    category: "plate",
    boneSurfaceOrRegion: "Midline vertical plate descending from the cribriform plate",
    exactLocation: "Thin midline plate extending inferiorly from the cribriform plate to contribute to the superior part of the nasal septum",
    anatomicalOrientation: "Vertical sagittal plane; forms the superior bony nasal septum",
    relatedStructures: ["Vomer", "Septal cartilage", "Nasal crests of maxilla and palatine bones"],
    articulations: ["Joins the vomer inferiorly and septal cartilage anteriorly; these are septal unions rather than synovial joints"],
    clinicalSignificance: "Deviation contributes to nasal septal deformity and may be encountered in septoplasty and endoscopic sinonasal surgery",
    verificationStatus: "verified",
  },
  "Mental protuberance": {
    latinName: "Protuberantia mentalis",
    category: "surface",
    boneSurfaceOrRegion: "External surface of anterior mandibular body",
    exactLocation: "Midline triangular bony prominence on the anterior external surface of the mandibular symphysis, forming the chin",
    anatomicalOrientation: "Anterior midline, inferior mandibular body",
    relatedStructures: ["Mental tubercles", "Mental foramina", "Mandibular symphysis"],
    clinicalSignificance: "Chin contour and symphyseal landmark in mandibular trauma and genioplasty",
    verificationStatus: "verified",
  },
  "Mandibular angle": {
    latinName: "Angulus mandibulae",
    category: "angle",
    boneSurfaceOrRegion: "Junction of mandibular body and ramus",
    exactLocation: "Posteroinferior angle where the inferior border of the body meets the posterior border of the ramus",
    anatomicalOrientation: "Inferoposterior corner of each mandibular half",
    relatedStructures: ["Masseteric tuberosity (lateral surface)", "Pterygoid tuberosity (medial surface)", "Ramus of mandible"],
    muscleAttachments: ["Masseter inserts on the lateral surface of the ramus and angle; medial pterygoid inserts on the medial surface of the ramus and angle"],
    clinicalSignificance: "Commonly used surface and fracture landmark; gonial angle varies with age, dentition and individual morphology",
    verificationStatus: "verified",
  },
  "Mandibular foramen": {
    latinName: "Foramen mandibulae",
    category: "foramen",
    boneSurfaceOrRegion: "Medial surface of mandibular ramus",
    exactLocation: "Opening on the medial aspect of the ramus, leading into the mandibular canal; the lingula lies anterosuperior to its margin",
    anatomicalOrientation: "Medial ramal surface; canal courses anteroinferiorly within the mandibular body",
    relatedStructures: ["Inferior alveolar nerve, artery and vein", "Lingula", "Sphenomandibular ligament", "Mandibular canal"],
    
    clinicalSignificance: "Target landmark for inferior alveolar nerve block; location varies and affects anesthetic success",
    verificationStatus: "verified",
  },
  "Condylar head": {
    latinName: "Caput mandibulae",
    category: "head",
    boneSurfaceOrRegion: "Superior end of mandibular condylar process",
    exactLocation: "Elliptical transverse articular head at the superior end of the mandibular condylar process; its long axis is generally mediolateral",
    anatomicalOrientation: "Superiorly directed articular surface, with the long axis oriented mediolaterally",
    relatedStructures: ["Mandibular neck", "Pterygoid fovea (on anterior neck)", "Articular disc", "Mandibular fossa and articular tubercle"],
    articulations: ["Temporal bone at the temporomandibular joint, with the articular disc interposed"],
    clinicalSignificance: "Condylar fractures can alter ramal height, occlusion and mandibular movement; articular surface is central to TMJ function",
    verificationStatus: "verified",
    verificationNote: "Lateral pterygoid inserts principally into the pterygoid fovea on the neck and the TMJ disc/capsule, not onto the articular head.",
  },
  "Infraorbital foramen": {
    latinName: "Foramen infraorbitale",
    category: "foramen",
    boneSurfaceOrRegion: "Anterior surface of maxillary body",
    exactLocation: "Opening on the anterior maxillary surface inferior to the orbital margin, continuing from the infraorbital canal",
    anatomicalOrientation: "Anterior-facing opening below the orbit",
    relatedStructures: ["Infraorbital nerve", "Infraorbital artery and vein", "Infraorbital canal"],
    clinicalSignificance: "Landmark for infraorbital nerve block and midface sensory examination; fracture may injure the infraorbital neurovascular bundle",
    verificationStatus: "verified",
  },
  "Maxillary tuberosity": {
    latinName: "Tuber maxillae",
    category: "tuberosity",
    boneSurfaceOrRegion: "Posterior surface of maxillary alveolar process/body",
    exactLocation: "Rounded prominence posterior to the last maxillary molar, forming the posterior end of the maxillary alveolar arch",
    anatomicalOrientation: "Posterior aspect of maxilla, adjacent to the pterygoid process",
    relatedStructures: ["Posterior superior alveolar foramina", "Pterygoid process", "Pterygoid venous plexus"],
    muscleAttachments: ["Deep head of medial pterygoid takes origin in part from the maxillary tuberosity and adjacent pyramidal process of palatine bone"],
    clinicalSignificance: "Relevant to posterior maxillary dental procedures, maxillary tuberosity fracture and local anesthetic techniques",
    verificationStatus: "verified",
  },
  "Palatine process": {
    latinName: "Processus palatinus maxillae",
    category: "process",
    boneSurfaceOrRegion: "Medial projection from maxillary body",
    exactLocation: "Horizontal shelf projecting medially from the nasal surface of each maxilla; right and left processes meet at the intermaxillary suture",
    anatomicalOrientation: "Medial and horizontal; forms the anterior three-quarters of the hard palate",
    relatedStructures: ["Intermaxillary suture", "Incisive canal and fossa", "Palatine bone horizontal plate", "Nasal cavity floor"],
    articulations: ["Opposite maxillary palatine process at the median palatine/intermaxillary suture; posteriorly with the horizontal plate of palatine bone"],
    clinicalSignificance: "Forms most of the hard palate; cleft palate and maxillary trauma may disrupt this bony platform",
    verificationStatus: "verified",
  },
  "Zygomatic arch": {
    latinName: "Arcus zygomaticus",
    category: "composite-regional-reference",
    boneSurfaceOrRegion: "Temporal process of zygomatic bone; arch continues posteriorly as zygomatic process of temporal bone",
    exactLocation: "Subcutaneous lateral facial arch formed by the temporal process of zygomatic bone anteriorly and zygomatic process of temporal bone posteriorly",
    anatomicalOrientation: "Transverse arch extending posterolaterally from the cheek toward the temporal bone",
    relatedStructures: ["Zygomaticotemporal suture", "Temporalis tendon deep to the arch", "Masseter muscle superficial and inferior to the arch"],
    muscleAttachments: ["Masseter originates from the inferior border and medial surface of the zygomatic arch; attachment spans both constituent bones"],
    articulations: ["Temporal process of zygomatic bone joins zygomatic process of temporal bone at the zygomaticotemporal suture"],
    clinicalSignificance: "Common site of isolated arch fracture; depression may restrict mandibular coronoid process movement and cause trismus",
    verificationStatus: "verified",
    verificationNote: "This is a composite arch, not a feature formed by the zygomatic bone alone.",
  },
  "Malar prominence": {
    latinName: "Eminentia malaris",
    category: "surface",
    boneSurfaceOrRegion: "Lateral and anterior surfaces of zygomatic body",
    exactLocation: "Most projecting part of the cheekbone over the zygomatic body, near the junction of its frontal, temporal and maxillary processes",
    anatomicalOrientation: "Anterolateral facial prominence",
    relatedStructures: ["Zygomaticofacial foramen", "Zygomatic arch", "Lateral orbital rim"],
    clinicalSignificance: "Important facial contour and reduction landmark in zygomaticomaxillary complex fractures",
    verificationStatus: "verified",
  },
  "Nasion": {
    latinName: "Nasion",
    category: "composite-regional-reference",
    boneSurfaceOrRegion: "Frontonasal suture at the midline; shared boundary of frontal and paired nasal bones",
    exactLocation: "Midline craniometric point at the intersection of the frontal bone and the two nasal bones",
    anatomicalOrientation: "Anterior midline at the root of the nose",
    relatedStructures: ["Frontal bone", "Right and left nasal bones", "Frontonasal suture"],
    clinicalSignificance: "Standard craniometric and cephalometric reference point; it is not a discrete process or surface feature belonging to one nasal bone",
    verificationStatus: "verified",
    verificationNote: "Retained as a regional reference point only; not counted as a unique anatomical projection of each nasal bone.",
  },
  "Bony nasal bridge": {
    category: "composite-regional-reference",
    boneSurfaceOrRegion: "Paired nasal bones and frontal processes of maxillae",
    exactLocation: "Upper bony framework of the external nose formed by the paired nasal bones and adjacent frontal processes of maxillae",
    anatomicalOrientation: "Anterior midline, extending inferiorly from the nasion",
    relatedStructures: ["Frontonasal suture", "Internasal suture", "Frontal processes of maxillae", "Upper lateral nasal cartilages"],
    clinicalSignificance: "Composite facial framework; nasal bone fracture assessment must distinguish nasal bones from adjacent maxillary frontal processes",
    verificationStatus: "verified",
    verificationNote: "A composite regional structure, not a landmark unique to either individual nasal bone.",
  },
  "Lacrimal sac fossa": {
    latinName: "Fossa sacci lacrimalis",
    category: "fossa",
    boneSurfaceOrRegion: "Medial orbital wall; lacrimal bone contributes its posterior lacrimal groove/crest and maxilla contributes the anterior lacrimal crest",
    exactLocation: "Vertical depression on the anterior part of the medial orbital wall, formed jointly by the lacrimal groove of the frontal process of maxilla and the lacrimal bone",
    anatomicalOrientation: "Anteromedial orbit, continuing inferiorly toward the nasolacrimal canal",
    relatedStructures: ["Lacrimal sac", "Anterior lacrimal crest of maxilla", "Posterior lacrimal crest of lacrimal bone", "Nasolacrimal duct", "Medial palpebral ligament"],
    ligamentAttachments: ["Deep part of the medial palpebral ligament attaches along the anterior and posterior lacrimal crests; the fossa itself is a shared depression rather than a single-bone enthesis"],
    clinicalSignificance: "Key landmark for dacryocystorhinostomy and lacrimal drainage surgery; injury can disrupt the medial canthal tendon attachment",
    verificationStatus: "verified",
    verificationNote: "The fossa is composite and must not be attributed exclusively to the lacrimal bone.",
  },
  "Horizontal plate": {
    latinName: "Lamina horizontalis ossis palatini",
    category: "plate",
    boneSurfaceOrRegion: "Horizontal part of palatine bone",
    exactLocation: "Medially projecting horizontal plate of each palatine bone; the two plates meet at the median palatine suture and join the maxillary palatine processes anteriorly",
    anatomicalOrientation: "Horizontal, forming the posterior quarter of the hard palate and floor of the nasal cavity",
    relatedStructures: ["Median palatine suture", "Transverse palatine suture", "Posterior nasal spine", "Nasal crest"],
    articulations: ["Opposite palatine horizontal plate medially; maxillary palatine process anteriorly; vomer superiorly along the nasal crest"],
    clinicalSignificance: "Forms the posterior hard palate; relevant to palatal fracture, cleft palate and surgical access to the posterior nasal cavity",
    verificationStatus: "verified",
  },
  "Greater palatine foramen": {
    latinName: "Foramen palatinum majus",
    category: "foramen",
    boneSurfaceOrRegion: "Posterolateral hard palate on the palatine bone, near the junction of its horizontal plate and pyramidal process",
    exactLocation: "Opening on the oral surface of the posterior hard palate, usually medial to the maxillary third molar region; exact position varies",
    anatomicalOrientation: "Inferior/oral opening; greater palatine canal runs superiorly through the palatine bone",
    relatedStructures: ["Greater palatine nerve", "Greater palatine vessels", "Lesser palatine foramina"],
    clinicalSignificance: "Landmark for greater palatine nerve block and palatal surgery; location and accessory foramina vary",
    verificationStatus: "variable",
    verificationNote: "Typical position is described; number, size and precise location of accessory palatine foramina vary.",
  },
  "Vomer": {
    latinName: "Vomer",
    category: "plate",
    boneSurfaceOrRegion: "Posteroinferior bony nasal septum",
    exactLocation: "Thin midline plough-shaped plate forming the posterior-inferior part of the nasal septum; its superior alae embrace the rostrum of sphenoid",
    anatomicalOrientation: "Vertical sagittal plane, with inferior borders resting on the nasal crests of maxillae and palatine bones",
    relatedStructures: ["Perpendicular plate of ethmoid", "Septal cartilage", "Sphenoid rostrum", "Nasal crests of maxilla and palatine bones"],
    articulations: ["Perpendicular plate of ethmoid superiorly; sphenoid rostrum posterosuperiorly; maxillary and palatine nasal crests inferiorly; septal cartilage anterosuperiorly"],
    clinicalSignificance: "Contributes to nasal septal deviation and is relevant to septoplasty and endoscopic sinonasal surgery",
    verificationStatus: "verified",
  },
  "Inferior nasal meatus": {
    category: "anatomical-space",
    boneSurfaceOrRegion: "Nasal cavity space inferior to the inferior nasal concha and superior to the floor of the nasal cavity",
    exactLocation: "Long passage beneath the inferior nasal concha along the lateral wall of the nasal cavity; the nasolacrimal duct opens into its anterior part",
    anatomicalOrientation: "Anteroposterior airway passage, inferior to the conchal bone",
    relatedStructures: ["Inferior nasal concha", "Nasolacrimal duct opening", "Nasal cavity floor"],
    clinicalSignificance: "Important drainage and airway space; not a bony projection, surface or process of the inferior nasal concha",
    verificationStatus: "not-applicable",
    verificationNote: "An anatomical space adjacent to the concha, retained as a related-structure index entry rather than counted as a bone landmark.",
  },
};

function slugLandmark(value: string): string {
  return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}


type SupplementalLandmark = {
  name: string;
  latinName?: string;
  description: string;
  category: import("./types").LandmarkCategory;
  boneSurfaceOrRegion: string;
  exactLocation: string;
  anatomicalOrientation: string;
  relatedStructures: string[];
  sourceIds: string[];
  muscleAttachments?: string[];
  ligamentAttachments?: string[];
  articulations?: string[];
  clinicalSignificance: string;
  verificationStatus?: import("./types").ResearchStatus;
  verificationNote?: string;
};

const SUPPLEMENTAL_LANDMARKS: Record<string, SupplementalLandmark[]> = {
  "ax-cran-frontal": [
    {name:"Frontal eminence",latinName:"Tuber frontale",description:"Rounded elevation of the frontal squama.",category:"surface",boneSurfaceOrRegion:"External frontal squama",exactLocation:"Paired rounded elevations on the external frontal squama, superior to the superciliary arches",anatomicalOrientation:"Anterior external surface, one on each side of the midline",relatedStructures:["Frontal squama","Superciliary arch"],sourceIds:[src.openstax,src.frontal],clinicalSignificance:"Surface contour landmark; prominence varies."},
    {name:"Superciliary arch",latinName:"Arcus superciliaris",description:"Curved bony ridge above the medial orbital margin.",category:"ridge",boneSurfaceOrRegion:"External frontal squama above the orbit",exactLocation:"Arched prominence above the medial part of each supraorbital margin, extending laterally from the glabella",anatomicalOrientation:"Anterior, immediately superior to the orbit",relatedStructures:["Glabella","Supraorbital margin","Frontal sinus"],sourceIds:[src.openstax,src.frontal],muscleAttachments:["Corrugator supercilii arises from the medial superciliary arch/medial supraorbital ridge"],clinicalSignificance:"Palpable brow landmark and attachment region for corrugator supercilii."},
    {name:"Zygomatic process of frontal bone",latinName:"Processus zygomaticus ossis frontalis",description:"Lateral projection of the frontal bone that meets the zygomatic bone.",category:"process",boneSurfaceOrRegion:"Lateral orbital margin of frontal bone",exactLocation:"Inferolateral projection from the frontal bone at the junction of its squamous and orbital parts, articulating with the frontal process of zygomatic bone",anatomicalOrientation:"Projects inferolaterally to form the superior lateral orbital rim",relatedStructures:["Frontal process of zygomatic bone","Frontozygomatic suture","Lateral orbital rim"],sourceIds:[src.openstax,src.frontal],articulations:["Frontal process of zygomatic bone at the frontozygomatic suture"],clinicalSignificance:"Important landmark in orbital rim and zygomaticomaxillary complex trauma."},
    {name:"Orbital part of frontal bone",latinName:"Pars orbitalis ossis frontalis",description:"Paired horizontal plates forming most of the orbital roofs.",category:"surface",boneSurfaceOrRegion:"Orbital part of frontal bone",exactLocation:"Thin horizontal plates extending posteriorly from the supraorbital margins to form the roofs of the orbits",anatomicalOrientation:"Inferior-facing orbital surfaces and superior-facing anterior cranial fossa surfaces",relatedStructures:["Orbital roof","Lacrimal gland fossa","Trochlear fovea/spine","Anterior cranial fossa"],sourceIds:[src.openstax,src.frontal],clinicalSignificance:"Orbital roof fractures may involve the anterior cranial fossa and intracranial structures."},
    {name:"Nasal part of frontal bone",latinName:"Pars nasalis ossis frontalis",description:"Midline inferior part of frontal bone contributing to the root of the nose.",category:"process",boneSurfaceOrRegion:"Inferior midline frontal bone between the orbital parts",exactLocation:"Irregular midline projection between the orbital plates, articulating with nasal bones and frontal processes of maxillae",anatomicalOrientation:"Inferior and anterior at the frontonasal junction",relatedStructures:["Nasal bones","Frontal processes of maxillae","Nasion","Frontal spine"],sourceIds:[src.openstax,src.frontal],articulations:["Right and left nasal bones and frontal processes of maxillae"],clinicalSignificance:"Contributes to the bony root of the nose and frontonasal junction."},
  ],
  "ax-cran-parietal": [
    {name:"Sagittal border of parietal bone",latinName:"Margo sagittalis",description:"Superior border articulating with the opposite parietal bone.",category:"border",boneSurfaceOrRegion:"Superior margin of parietal squama",exactLocation:"Thick superior border extending anteroposteriorly along the midline",anatomicalOrientation:"Medial-superior border",relatedStructures:["Opposite parietal bone","Sagittal suture"],sourceIds:[src.openstax,src.skull],articulations:["Opposite parietal bone at the sagittal suture"],clinicalSignificance:"Suture landmark in cranial vault assessment."},
    {name:"Frontal border of parietal bone",latinName:"Margo frontalis",description:"Anterior border articulating with the frontal bone.",category:"border",boneSurfaceOrRegion:"Anterior margin of parietal squama",exactLocation:"Concave anterior border extending from the sphenoid angle toward the sagittal border",anatomicalOrientation:"Anterior border",relatedStructures:["Frontal bone","Bregma"],sourceIds:[src.openstax,src.skull],articulations:["Frontal bone at the coronal suture"],clinicalSignificance:"Coronal suture is a landmark in cranial trauma and cranial surgery."},
    {name:"Occipital border of parietal bone",latinName:"Margo occipitalis",description:"Posterior border articulating with the occipital bone.",category:"border",boneSurfaceOrRegion:"Posterior margin of parietal squama",exactLocation:"Posterior serrated border extending from the sagittal border toward the mastoid angle",anatomicalOrientation:"Posterior border",relatedStructures:["Occipital bone","Lambda"],sourceIds:[src.openstax,src.skull],articulations:["Occipital bone at the lambdoid suture"],clinicalSignificance:"Lambdoid suture is a cranial surface landmark."},
    {name:"Squamous border of parietal bone",latinName:"Margo squamosus",description:"Inferior border articulating with temporal and sphenoid bones.",category:"border",boneSurfaceOrRegion:"Inferior margin of parietal squama",exactLocation:"Arcuate inferior border with overlapping bevelled segments",anatomicalOrientation:"Inferolateral border",relatedStructures:["Temporal bone","Greater wing of sphenoid","Pterion"],sourceIds:[src.openstax,src.skull],articulations:["Squamous part of temporal bone and greater wing of sphenoid"],clinicalSignificance:"Contributes to the pterion and squamous suture region."},
    {name:"Parietal foramen",latinName:"Foramen parietale",description:"Small and inconstant opening near the sagittal border.",category:"foramen",boneSurfaceOrRegion:"Posterior part of sagittal border of parietal bone",exactLocation:"Small opening near the sagittal suture, usually close to the parietal eminence's posterior level; may be absent",anatomicalOrientation:"Near the superomedial calvarial surface",relatedStructures:["Emissary vein","Superior sagittal sinus"],sourceIds:[src.skull],clinicalSignificance:"Variable emissary venous passage; presence and patency differ between individuals.",verificationStatus:"variable",verificationNote:"Parietal foramina are inconstant and may be absent or multiple."},
    {name:"Grooves for middle meningeal vessels",latinName:"Sulci arteriosi",description:"Vascular grooves on the internal surface of the parietal bone.",category:"groove",boneSurfaceOrRegion:"Internal surface of parietal squama",exactLocation:"Branching impressions radiating from the anteroinferior region of the internal parietal surface",anatomicalOrientation:"Internal endocranial surface",relatedStructures:["Middle meningeal artery and veins","Dura mater"],sourceIds:[src.openstax,src.skull],clinicalSignificance:"Fractures crossing a vascular groove may be associated with middle meningeal vessel injury and epidural hematoma."},
  ],
  "ax-cran-temporal": [
    {name:"External acoustic meatus",latinName:"Meatus acusticus externus",description:"Bony canal leading from the auricle toward the tympanic membrane.",category:"canal",boneSurfaceOrRegion:"Tympanic part of temporal bone",exactLocation:"Lateral opening in the tympanic part, extending medially to the tympanic membrane",anatomicalOrientation:"Lateral-to-medial canal",relatedStructures:["Tympanic membrane","Tympanic part","Mastoid and squamous parts"],sourceIds:[src.openstax,src.skull],clinicalSignificance:"Landmark in otoscopy and temporal bone fracture assessment."},
    {name:"Internal acoustic meatus",latinName:"Meatus acusticus internus",description:"Canal on the posterior surface of the petrous temporal bone.",category:"canal",boneSurfaceOrRegion:"Posterior surface of petrous part",exactLocation:"Opening on the posterior surface of the petrous pyramid, leading laterally into the internal acoustic canal",anatomicalOrientation:"Medial posterior petrous surface",relatedStructures:["Facial nerve","Vestibulocochlear nerve","Labyrinthine vessels"],sourceIds:[src.openstax,src.skull],clinicalSignificance:"Important in vestibular schwannoma, facial nerve and inner ear pathology."},
    {name:"Styloid process",latinName:"Processus styloideus",description:"Slender pointed projection from the inferior temporal bone.",category:"process",boneSurfaceOrRegion:"Inferior surface of temporal bone, anteromedial to mastoid process",exactLocation:"Long slender projection descending from the inferior temporal bone, anterior to the stylomastoid foramen",anatomicalOrientation:"Inferiorly directed, slightly anteromedial",relatedStructures:["Stylohyoid ligament","Stylomandibular ligament","Carotid arteries","Cranial nerves VII, IX, X and XII in adjacent region"],muscleAttachments:["Styloglossus originates from the styloid process","Stylohyoid originates from the styloid process","Stylopharyngeus originates from the styloid process"],ligamentAttachments:["Stylohyoid ligament extends from the styloid process to the lesser cornu of hyoid","Stylomandibular ligament extends from the styloid process to the angle/ramus of mandible"],sourceIds:[src.styloid],clinicalSignificance:"Elongation or ossification of the stylohyoid complex may cause Eagle syndrome."},
    {name:"Carotid canal",latinName:"Canalis caroticus",description:"Bony canal transmitting the internal carotid artery into the cranial cavity.",category:"canal",boneSurfaceOrRegion:"Petrous part of temporal bone",exactLocation:"External opening on the inferior petrous surface anteromedial to the jugular fossa; canal ascends and turns anteromedially",anatomicalOrientation:"Inferior entry with superior and anteromedial course",relatedStructures:["Internal carotid artery","Carotid sympathetic plexus","Foramen lacerum"],sourceIds:[src.openstax,src.skull],clinicalSignificance:"Critical landmark in skull-base surgery and carotid canal fracture assessment."},
    {name:"Stylomastoid foramen",latinName:"Foramen stylomastoideum",description:"Opening between styloid and mastoid processes.",category:"foramen",boneSurfaceOrRegion:"Inferior temporal bone at the junction of styloid and mastoid processes",exactLocation:"Small opening on the inferior temporal surface between the styloid and mastoid processes",anatomicalOrientation:"Inferior skull base",relatedStructures:["Facial nerve (CN VII)","Stylomastoid artery"],sourceIds:[src.openstax,src.skull],clinicalSignificance:"Exit of facial nerve from temporal bone; injury can cause ipsilateral facial paralysis."},
    {name:"Articular tubercle of temporal bone",latinName:"Tuberculum articulare",description:"Anterior bony eminence bounding the mandibular fossa.",category:"tubercle",boneSurfaceOrRegion:"Inferior surface of squamous temporal bone",exactLocation:"Transverse convex eminence anterior to mandibular fossa, forming the anterior articular boundary of the TMJ",anatomicalOrientation:"Inferior-facing and anterior to mandibular fossa",relatedStructures:["Mandibular condyle","Articular disc","TMJ capsule"],articulations:["Mandibular condyle and articular disc during translation at the temporomandibular joint"],sourceIds:[src.openstax,src.skull],clinicalSignificance:"Guides condylar translation and is relevant to TMJ dislocation and degenerative change."},
    {name:"Mastoid notch",latinName:"Incisura mastoidea",description:"Medial groove on the mastoid process for the posterior belly of digastric.",category:"notch",boneSurfaceOrRegion:"Medial surface of mastoid process",exactLocation:"Deep longitudinal groove on the medial side of the mastoid process",anatomicalOrientation:"Inferior temporal bone, medial to mastoid process",relatedStructures:["Posterior belly of digastric","Occipital artery groove"],muscleAttachments:["Posterior belly of digastric originates from the mastoid notch"],sourceIds:[src.digastric],clinicalSignificance:"Direct attachment landmark for the posterior belly of digastric."},
  ],
  "ax-cran-occipital": [
    {name:"External occipital crest",latinName:"Crista occipitalis externa",description:"Midline ridge extending inferiorly from the external occipital protuberance.",category:"crest",boneSurfaceOrRegion:"External surface of occipital squama",exactLocation:"Midline ridge descending from the external occipital protuberance toward the foramen magnum",anatomicalOrientation:"Posterior midline, inferiorly directed",relatedStructures:["Nuchal ligament","Foramen magnum"],ligamentAttachments:["Nuchal ligament attaches along the external occipital crest"],sourceIds:[src.occipital],clinicalSignificance:"Attachment landmark for the nuchal ligament."},
    {name:"Superior nuchal line",latinName:"Linea nuchalis superior",description:"Curved ridge extending laterally from the external occipital protuberance.",category:"line",boneSurfaceOrRegion:"External occipital squama",exactLocation:"Curved transverse ridge extending laterally from the external occipital protuberance",anatomicalOrientation:"Posterolateral ridge",relatedStructures:["External occipital protuberance","Inferior nuchal line","Nuchal muscles"],muscleAttachments:["Trapezius attaches to the medial part; sternocleidomastoid and splenius capitis attach to lateral portions as described in regional anatomy"],sourceIds:[src.occipital],clinicalSignificance:"Major attachment line for posterior cervical muscles."},
    {name:"Inferior nuchal line",latinName:"Linea nuchalis inferior",description:"Curved ridge inferior to the superior nuchal line.",category:"line",boneSurfaceOrRegion:"External occipital squama",exactLocation:"Paired curved ridge below the superior nuchal line, extending laterally from the external occipital crest",anatomicalOrientation:"Posterior surface, inferior to superior nuchal line",relatedStructures:["Rectus capitis posterior major and minor","Obliquus capitis superior"],muscleAttachments:["Rectus capitis posterior major and minor attach to the occipital bone in the region between the nuchal lines and below the inferior nuchal line, respectively"],sourceIds:[src.occipital],clinicalSignificance:"Attachment landmark for suboccipital muscles."},
    {name:"Hypoglossal canal",latinName:"Canalis nervi hypoglossi",description:"Canal transmitting the hypoglossal nerve through the occipital bone.",category:"canal",boneSurfaceOrRegion:"Lateral part of occipital bone, anterolateral to foramen magnum",exactLocation:"Short canal above the anterolateral margin of each occipital condyle",anatomicalOrientation:"Courses anterolaterally from posterior cranial fossa to external skull base",relatedStructures:["Hypoglossal nerve (CN XII)","Venous plexus","Occipital condyle"],sourceIds:[src.occipital,src.skull],clinicalSignificance:"Lesions or fractures may cause hypoglossal nerve palsy."},
    {name:"Clivus",latinName:"Clivus",description:"Sloping surface of the central skull base formed by sphenoid and occipital bones.",category:"surface",boneSurfaceOrRegion:"Basilar occipital part, continuous superiorly with sphenoid body",exactLocation:"Sloping midline surface from dorsum sellae to foramen magnum; inferior portion is formed by basilar occipital bone",anatomicalOrientation:"Posterior-inferior slope of central cranial base",relatedStructures:["Dorsum sellae","Basilar occipital part","Foramen magnum","Brainstem"],sourceIds:[src.occipital,src.skull],clinicalSignificance:"Important skull-base imaging and surgical landmark; clival lesions may compress the brainstem."},
    {name:"Internal occipital protuberance",latinName:"Protuberantia occipitalis interna",description:"Midline prominence on the internal surface of occipital squama.",category:"process",boneSurfaceOrRegion:"Internal surface of occipital squama",exactLocation:"Midline internal prominence at the confluence of grooves for dural venous sinuses",anatomicalOrientation:"Endocranial posterior midline",relatedStructures:["Confluence of sinuses","Internal occipital crest","Grooves for transverse sinuses"],sourceIds:[src.occipital,src.skull],clinicalSignificance:"Dural venous sinus and posterior cranial fossa orientation landmark."},
  ],
  "ax-cran-sphenoid": [
    {name:"Body of sphenoid",latinName:"Corpus ossis sphenoidalis",description:"Central part of sphenoid containing the sphenoidal sinuses.",category:"body",boneSurfaceOrRegion:"Central sphenoid",exactLocation:"Cuboidal central mass between the greater and lesser wings, posterior to ethmoid and anterior to basilar occipital part",anatomicalOrientation:"Midline central skull base",relatedStructures:["Sphenoidal sinus","Sella turcica","Optic canals","Pterygoid processes"],sourceIds:[src.sphenoid,src.openstax],clinicalSignificance:"Central landmark in transsphenoidal pituitary surgery."},
    {name:"Greater wing of sphenoid",latinName:"Ala major ossis sphenoidalis",description:"Large lateral wing contributing to middle cranial fossa, orbit and temporal region.",category:"process",boneSurfaceOrRegion:"Lateral sphenoid body",exactLocation:"Projects laterally from sphenoid body; contributes to floor of middle cranial fossa and lateral orbital wall",anatomicalOrientation:"Lateral and posterolateral wing",relatedStructures:["Foramina rotundum, ovale and spinosum","Superior orbital fissure","Temporal fossa","Infratemporal fossa"],sourceIds:[src.sphenoid,src.openstax],clinicalSignificance:"Contains important foramina and forms part of orbit and middle cranial fossa."},
    {name:"Lesser wing of sphenoid",latinName:"Ala minor ossis sphenoidalis",description:"Thin triangular wing forming posterior part of anterior cranial fossa and superior orbital boundary.",category:"process",boneSurfaceOrRegion:"Superior-anterior sphenoid body",exactLocation:"Thin triangular projection extending laterally from the anterosuperior sphenoid body; its posterior border separates anterior and middle cranial fossae",anatomicalOrientation:"Projects laterally and slightly superiorly",relatedStructures:["Optic canal","Anterior clinoid process","Superior orbital fissure"],sourceIds:[src.sphenoid,src.openstax],clinicalSignificance:"Landmark for optic canal, orbital apex and cranial fossa boundaries."},
    {name:"Foramen rotundum",latinName:"Foramen rotundum",description:"Round opening in the greater wing transmitting maxillary nerve.",category:"foramen",boneSurfaceOrRegion:"Greater wing of sphenoid",exactLocation:"Opening in the anterior part of the greater wing, posteroinferior to the medial end of superior orbital fissure",anatomicalOrientation:"Runs anteroinferiorly from middle cranial fossa to pterygopalatine fossa",relatedStructures:["Maxillary nerve (V2)","Pterygopalatine fossa"],sourceIds:[src.sphenoid,src.skull],clinicalSignificance:"V2 passage; relevant to skull-base lesions and perineural tumor spread."},
    {name:"Foramen ovale",latinName:"Foramen ovale",description:"Oval opening in the greater wing transmitting mandibular nerve.",category:"foramen",boneSurfaceOrRegion:"Greater wing of sphenoid",exactLocation:"Large oval opening posterolateral to foramen rotundum in the greater wing",anatomicalOrientation:"Courses inferiorly from middle cranial fossa to infratemporal fossa",relatedStructures:["Mandibular nerve (V3)","Accessory meningeal artery","Lesser petrosal nerve (variable passage)"],sourceIds:[src.sphenoid,src.skull],clinicalSignificance:"V3 passage and landmark for selected skull-base procedures."},
    {name:"Foramen spinosum",latinName:"Foramen spinosum",description:"Small opening posterolateral to foramen ovale.",category:"foramen",boneSurfaceOrRegion:"Greater wing of sphenoid near spine of sphenoid",exactLocation:"Small opening posterolateral to foramen ovale, adjacent to the sphenoid spine",anatomicalOrientation:"Connects middle cranial fossa and infratemporal fossa",relatedStructures:["Middle meningeal artery and vein","Meningeal branch of mandibular nerve"],sourceIds:[src.sphenoid,src.skull],clinicalSignificance:"Middle meningeal artery passage; relevant to epidural hematoma and skull-base trauma."},
    {name:"Pterygoid hamulus",latinName:"Hamulus pterygoideus",description:"Hook-like inferior projection at the end of the medial pterygoid plate.",category:"process",boneSurfaceOrRegion:"Inferior end of medial pterygoid plate",exactLocation:"Small hook curving laterally at the inferior tip of the medial pterygoid plate",anatomicalOrientation:"Inferior projection with a laterally curved tip",relatedStructures:["Tensor veli palatini tendon","Pterygoid fossa","Hamular bursa"],sourceIds:[src.sphenoid,src.openstax],clinicalSignificance:"Acts as a pulley for tensor veli palatini tendon; hamular bursitis may cause oropharyngeal pain."},
    {name:"Sphenoidal sinus",latinName:"Sinus sphenoidalis",description:"Air cavity within the body of sphenoid.",category:"sinus",boneSurfaceOrRegion:"Body of sphenoid",exactLocation:"Paired or asymmetric air cavities within sphenoid body, separated by a variable intersinus septum",anatomicalOrientation:"Central skull base, posterior to nasal cavity and inferior to sella turcica",relatedStructures:["Sella turcica","Pituitary gland","Optic canals","Cavernous sinuses","Sphenoethmoidal recess"],sourceIds:[src.sphenoid,src.openstax],clinicalSignificance:"Critical corridor for transsphenoidal surgery; sinus septa and adjacent neurovascular relationships vary.",verificationStatus:"variable",verificationNote:"Sinus septation and relationship to carotid canals and optic canals are variable."},
    {name:"Carotid sulcus",latinName:"Sulcus caroticus",description:"Groove on the side of sphenoid body for cavernous part of internal carotid artery.",category:"groove",boneSurfaceOrRegion:"Lateral surface of sphenoid body",exactLocation:"Curved groove on the lateral aspect of sphenoid body, adjacent to the sella and cavernous sinus region",anatomicalOrientation:"Lateral skull base groove",relatedStructures:["Internal carotid artery","Cavernous sinus","Sphenoid body"],sourceIds:[src.sphenoid,src.skull],clinicalSignificance:"Important relationship in cavernous sinus and skull-base surgery."},
  ],
  "ax-cran-ethmoid": [
    {name:"Ethmoidal labyrinth",latinName:"Labyrinthus ethmoidalis",description:"Paired lateral masses containing ethmoidal air cells.",category:"body",boneSurfaceOrRegion:"Right and left lateral masses of ethmoid",exactLocation:"Honeycomb-like lateral masses between the nasal cavity and medial orbital walls",anatomicalOrientation:"Bilateral lateral masses, extending between frontal bone and sphenoid",relatedStructures:["Ethmoidal air cells","Lamina papyracea","Superior and middle nasal conchae","Uncinate process"],sourceIds:[src.ethmoid,src.openstax],clinicalSignificance:"Ethmoid sinus disease and endoscopic surgery involve close relationships to orbit and anterior cranial fossa."},
    {name:"Superior nasal concha",latinName:"Concha nasalis superior",description:"Small projection from the medial surface of ethmoidal labyrinth.",category:"process",boneSurfaceOrRegion:"Medial surface of ethmoidal labyrinth",exactLocation:"Curved bony shelf projecting medially from the upper part of ethmoidal labyrinth, above the middle nasal concha",anatomicalOrientation:"Medial projection into superior nasal cavity",relatedStructures:["Superior nasal meatus","Sphenoethmoidal recess","Olfactory region"],sourceIds:[src.ethmoid,src.nasalCavity,src.openstax],clinicalSignificance:"Landmark for superior nasal meatus and sphenoethmoidal recess."},
    {name:"Middle nasal concha",latinName:"Concha nasalis media",description:"Curved projection from ethmoid forming part of lateral nasal wall.",category:"process",boneSurfaceOrRegion:"Medial surface of ethmoidal labyrinth",exactLocation:"Curved bony shelf projecting medially into nasal cavity below superior concha",anatomicalOrientation:"Medial projection along lateral nasal wall",relatedStructures:["Middle nasal meatus","Ethmoidal bulla","Uncinate process","Hiatus semilunaris"],sourceIds:[src.ethmoid,src.nasalCavity,src.openstax],clinicalSignificance:"Important endoscopic landmark for drainage pathways of frontal, maxillary and anterior ethmoidal sinuses."},
    {name:"Uncinate process of ethmoid",latinName:"Processus uncinatus ossis ethmoidalis",description:"Thin curved projection from ethmoidal labyrinth.",category:"process",boneSurfaceOrRegion:"Anteroinferior medial surface of ethmoidal labyrinth",exactLocation:"Hook-shaped thin plate projecting posteroinferiorly from the ethmoid lateral mass, bordering the hiatus semilunaris",anatomicalOrientation:"Inferomedial projection into middle meatus",relatedStructures:["Hiatus semilunaris","Ethmoidal infundibulum","Maxillary sinus ostium","Ethmoidal bulla"],sourceIds:[src.ethmoid,src.nasalCavity],clinicalSignificance:"Key structure in functional endoscopic sinus surgery and ostiomeatal complex."},
    {name:"Lamina papyracea",latinName:"Lamina papyracea",description:"Very thin orbital plate of ethmoid forming much of medial orbital wall.",category:"plate",boneSurfaceOrRegion:"Orbital surface of ethmoidal labyrinth",exactLocation:"Paper-thin lateral plate of ethmoid separating ethmoidal air cells from the medial orbit",anatomicalOrientation:"Lateral-facing orbital wall",relatedStructures:["Periorbita","Ethmoidal air cells","Anterior and posterior ethmoidal canals"],sourceIds:[src.ethmoid,src.orbitalAnatomy],clinicalSignificance:"Thin plate may be breached in ethmoid infection, trauma or endoscopic sinus surgery, risking orbital injury."},
    {name:"Ethmoidal bulla",latinName:"Bulla ethmoidalis",description:"Rounded elevation in the lateral wall of the middle nasal meatus produced by middle ethmoidal cells.",category:"surface",boneSurfaceOrRegion:"Lateral wall of middle nasal meatus, overlying ethmoidal labyrinth",exactLocation:"Rounded prominence superior to the hiatus semilunaris in the middle meatus",anatomicalOrientation:"Medial nasal cavity, lateral wall",relatedStructures:["Middle ethmoidal air cells","Hiatus semilunaris","Uncinate process"],sourceIds:[src.ethmoid,src.nasalCavity],clinicalSignificance:"Endoscopic landmark for middle meatal sinus drainage."},
  ],
  "ax-face-mandible": [
    {name:"Mental foramen",latinName:"Foramen mentale",description:"Opening on the anterolateral mandibular body.",category:"foramen",boneSurfaceOrRegion:"Anterolateral surface of mandibular body",exactLocation:"Usually below the second premolar region, approximately midway between alveolar and inferior borders; position varies",anatomicalOrientation:"Anterolateral opening",relatedStructures:["Mental nerve","Mental artery and vein","Mandibular canal"],sourceIds:[src.mandible,src.openstax],clinicalSignificance:"Landmark for mental nerve block and risk assessment during mandibular surgery.",verificationStatus:"variable",verificationNote:"Typical tooth-level relation is variable with dentition and individual anatomy."},
    {name:"Mylohyoid line",latinName:"Linea mylohyoidea",description:"Oblique ridge on the medial surface of mandibular body.",category:"line",boneSurfaceOrRegion:"Medial surface of mandibular body",exactLocation:"Oblique ridge extending posteriosuperiorly from the symphyseal region toward the medial ramus",anatomicalOrientation:"Medial mandibular surface",relatedStructures:["Sublingual fossa","Submandibular fossa","Mylohyoid muscle"],muscleAttachments:["Mylohyoid originates from the mylohyoid line"],sourceIds:[src.mandible,src.openstax],clinicalSignificance:"Direct origin landmark for mylohyoid; relevant to floor-of-mouth and submandibular anatomy."},
    {name:"Coronoid process",latinName:"Processus coronoideus mandibulae",description:"Anterior superior projection of mandibular ramus.",category:"process",boneSurfaceOrRegion:"Anterosuperior ramus",exactLocation:"Triangular projection from the anterior superior ramus, anterior to the mandibular notch",anatomicalOrientation:"Superior projection from anterior ramus",relatedStructures:["Temporalis tendon","Mandibular notch","Zygomatic arch"],muscleAttachments:["Temporalis inserts on the coronoid process and anterior border of mandibular ramus"],sourceIds:[src.mandible,src.openstax],clinicalSignificance:"Coronoid hyperplasia or fracture may restrict mandibular opening."},
    {name:"Mandibular notch",latinName:"Incisura mandibulae",description:"Concavity between coronoid and condylar processes.",category:"notch",boneSurfaceOrRegion:"Superior border of mandibular ramus",exactLocation:"Semilunar concavity between the coronoid process anteriorly and condylar process posteriorly",anatomicalOrientation:"Superior border of ramus",relatedStructures:["Masseteric nerve and vessels","Coronoid process","Condylar process"],sourceIds:[src.mandible],clinicalSignificance:"Passage for masseteric neurovascular bundle."},
    {name:"Lingula of mandible",latinName:"Lingula mandibulae",description:"Tongue-shaped projection guarding the mandibular foramen.",category:"process",boneSurfaceOrRegion:"Medial surface of mandibular ramus",exactLocation:"Small tongue-like projection immediately anterosuperior to the mandibular foramen",anatomicalOrientation:"Medial ramal surface",relatedStructures:["Mandibular foramen","Inferior alveolar neurovascular bundle","Sphenomandibular ligament"],ligamentAttachments:["Sphenomandibular ligament attaches to the lingula"],sourceIds:[src.mandible,src.openstax],clinicalSignificance:"Important landmark for inferior alveolar nerve block and sagittal split ramus osteotomy."},
    {name:"Alveolar process of mandible",latinName:"Processus alveolaris mandibulae",description:"Tooth-bearing superior part of mandibular body.",category:"process",boneSurfaceOrRegion:"Superior border of mandibular body",exactLocation:"Superior ridge of mandibular body containing alveoli for mandibular teeth",anatomicalOrientation:"Superior tooth-bearing margin",relatedStructures:["Dental alveoli","Teeth","Inferior alveolar canal"],sourceIds:[src.mandible,src.openstax],clinicalSignificance:"Alveolar bone resorbs after tooth loss and is important in dental implant planning."},
  ],
  "ax-face-maxilla": [
    {name:"Frontal process of maxilla",latinName:"Processus frontalis maxillae",description:"Vertical projection of maxilla ascending beside the nose.",category:"process",boneSurfaceOrRegion:"Anteromedial maxillary body",exactLocation:"Vertical process ascending from the superomedial maxilla to articulate with frontal, nasal and lacrimal bones",anatomicalOrientation:"Superior projection along lateral side of nasal bridge",relatedStructures:["Anterior lacrimal crest","Nasal bone","Frontal bone","Lacrimal bone"],articulations:["Frontal, nasal and lacrimal bones"],sourceIds:[src.maxilla,src.openstax],clinicalSignificance:"Contributes to nasal bridge and anterior lacrimal fossa boundary."},
    {name:"Zygomatic process of maxilla",latinName:"Processus zygomaticus maxillae",description:"Lateral projection of maxilla joining zygomatic bone.",category:"process",boneSurfaceOrRegion:"Lateral maxillary body",exactLocation:"Triangular lateral projection at the junction of anterior, infratemporal and orbital surfaces",anatomicalOrientation:"Projects laterally toward zygomatic bone",relatedStructures:["Zygomatic bone","Maxillary sinus","Infratemporal surface"],articulations:["Zygomatic bone"],sourceIds:[src.maxilla,src.openstax],clinicalSignificance:"Landmark in midface and zygomaticomaxillary complex fractures."},
    {name:"Alveolar process of maxilla",latinName:"Processus alveolaris maxillae",description:"Tooth-bearing inferior part of maxilla.",category:"process",boneSurfaceOrRegion:"Inferior maxillary border",exactLocation:"Curved inferior process containing alveoli for upper teeth",anatomicalOrientation:"Inferior tooth-bearing margin",relatedStructures:["Dental alveoli","Maxillary sinus floor","Palatine process"],sourceIds:[src.maxilla,src.openstax],clinicalSignificance:"Alveolar process supports upper teeth and undergoes resorption after tooth loss."},
    {name:"Infraorbital groove and canal",latinName:"Sulcus et canalis infraorbitalis",description:"Passage in orbital floor carrying infraorbital neurovascular bundle.",category:"canal",boneSurfaceOrRegion:"Orbital surface of maxillary body",exactLocation:"Groove begins posteriorly on the orbital floor and continues anteriorly as a canal opening at the infraorbital foramen",anatomicalOrientation:"Anterior course within orbital floor",relatedStructures:["Infraorbital nerve","Infraorbital artery and vein","Infraorbital foramen"],sourceIds:[src.maxilla,src.openstax],clinicalSignificance:"Can be injured in orbital floor or midface fractures, producing infraorbital sensory deficit."},
    {name:"Anterior nasal spine of maxilla",latinName:"Spina nasalis anterior",description:"Midline bony projection at the inferior margin of piriform aperture.",category:"spine",boneSurfaceOrRegion:"Medial inferior border of anterior maxilla",exactLocation:"Midline projection formed by union of the right and left maxillae at the inferior margin of the anterior nasal aperture",anatomicalOrientation:"Anterior midline, projecting into the base of the nasal aperture",relatedStructures:["Piriform aperture","Nasal septal cartilage","Nasal septum"],sourceIds:[src.maxilla,src.openstax],clinicalSignificance:"Useful midline landmark in rhinoplasty and facial anthropometry."},
    {name:"Maxillary sinus",latinName:"Sinus maxillaris",description:"Large air cavity within the body of maxilla.",category:"sinus",boneSurfaceOrRegion:"Body of maxilla",exactLocation:"Pyramidal air cavity within maxillary body, with floor near the roots of upper posterior teeth and roof forming much of orbital floor",anatomicalOrientation:"Lateral nasal cavity; apex extends toward zygomatic process",relatedStructures:["Middle meatus","Ostium","Orbital floor","Upper posterior tooth roots","Infraorbital canal"],sourceIds:[src.maxilla,src.openstax],clinicalSignificance:"Relevant to sinusitis, odontogenic infection, oroantral communication and maxillary sinus surgery.",verificationStatus:"variable",verificationNote:"Sinus size, septa and relation to dental roots vary."},
  ],
  "ax-face-zygomatic": [
    {name:"Frontal process of zygomatic bone",latinName:"Processus frontalis ossis zygomatici",description:"Superior projection joining frontal bone.",category:"process",boneSurfaceOrRegion:"Superior part of zygomatic body",exactLocation:"Superior projection articulating with zygomatic process of frontal bone",anatomicalOrientation:"Superior and slightly medial projection",relatedStructures:["Frontozygomatic suture","Lateral orbital rim"],articulations:["Zygomatic process of frontal bone"],sourceIds:[src.zygomatic,src.openstax],clinicalSignificance:"Landmark in lateral orbital rim and zygomaticomaxillary complex injuries."},
    {name:"Temporal process of zygomatic bone",latinName:"Processus temporalis ossis zygomatici",description:"Posterior projection forming anterior part of zygomatic arch.",category:"process",boneSurfaceOrRegion:"Posterior zygomatic body",exactLocation:"Posteriorly projecting process that joins the zygomatic process of temporal bone",anatomicalOrientation:"Posterior projection toward temporal bone",relatedStructures:["Zygomatic arch","Zygomaticotemporal suture","Masseter"],articulations:["Zygomatic process of temporal bone"],sourceIds:[src.zygomatic,src.openstax],muscleAttachments:["Masseter originates from the inferior border and medial surface of the composite zygomatic arch"],clinicalSignificance:"Part of zygomatic arch, commonly involved in arch fractures."},
    {name:"Maxillary process of zygomatic bone",latinName:"Processus maxillaris ossis zygomatici",description:"Anterior projection articulating with maxilla.",category:"process",boneSurfaceOrRegion:"Anteroinferior zygomatic body",exactLocation:"Anterior projection joining the zygomatic process of maxilla at the zygomaticomaxillary suture",anatomicalOrientation:"Anteroinferior projection",relatedStructures:["Zygomaticomaxillary suture","Infraorbital rim","Maxillary sinus"],articulations:["Zygomatic process of maxilla"],sourceIds:[src.zygomatic,src.openstax],clinicalSignificance:"Important buttress and reduction landmark in midface fractures."},
    {name:"Zygomaticofacial foramen",latinName:"Foramen zygomaticofaciale",description:"Small opening on the facial surface of zygomatic bone.",category:"foramen",boneSurfaceOrRegion:"Lateral/facial surface of zygomatic body",exactLocation:"Small foramen on the malar surface, transmitting zygomaticofacial neurovascular structures",anatomicalOrientation:"Anterolateral facial surface",relatedStructures:["Zygomaticofacial nerve","Zygomaticofacial vessels"],sourceIds:[src.zygomatic],clinicalSignificance:"May be multiple or variable; relevant to local sensory branches and facial approaches.",verificationStatus:"variable",verificationNote:"Number and position of foramina vary."},
    {name:"Zygomaticotemporal foramen",latinName:"Foramen zygomaticotemporale",description:"Opening on temporal surface of zygomatic bone.",category:"foramen",boneSurfaceOrRegion:"Temporal surface of zygomatic bone",exactLocation:"Small opening on the temporal surface of zygomatic body, transmitting zygomaticotemporal neurovascular structures",anatomicalOrientation:"Posteromedial-facing temporal surface",relatedStructures:["Zygomaticotemporal nerve","Zygomaticotemporal vessels"],sourceIds:[src.zygomatic],clinicalSignificance:"Foraminal number and position may vary."},
  ],
  "ax-face-nasal": [
    {name:"External surface of nasal bone",latinName:"Facies externa ossis nasalis",description:"Convex anterior surface of nasal bone.",category:"surface",boneSurfaceOrRegion:"Anterior surface of nasal bone",exactLocation:"Subcutaneous convex surface facing anteriorly, often with a small vascular foramen",anatomicalOrientation:"Anterior and slightly inferior-facing surface",relatedStructures:["Dorsum of nose","Nasal periosteum","Nasal cartilages"],sourceIds:[src.nose,src.openstax],clinicalSignificance:"Directly exposed to trauma; contour and thickness vary."},
    {name:"Internal surface of nasal bone",latinName:"Facies interna ossis nasalis",description:"Concave posterior surface facing the nasal cavity.",category:"surface",boneSurfaceOrRegion:"Posterior surface of nasal bone",exactLocation:"Concave surface facing the nasal cavity, with a groove for the anterior ethmoidal nerve in some descriptions",anatomicalOrientation:"Posterior surface toward nasal cavity",relatedStructures:["Nasal mucosa","Anterior ethmoidal nerve","Frontal process of maxilla"],sourceIds:[src.nose,src.nasalCavity],clinicalSignificance:"Relevant to nasal bone reduction and internal nasal framework."},
    {name:"Internasal border",latinName:"Margo internasalis",description:"Medial border articulating with opposite nasal bone.",category:"border",boneSurfaceOrRegion:"Medial edge of nasal bone",exactLocation:"Thick medial border meeting its contralateral counterpart in the midline",anatomicalOrientation:"Medial vertical border",relatedStructures:["Internasal suture","Nasal dorsum"],articulations:["Opposite nasal bone"],sourceIds:[src.nose,src.openstax],clinicalSignificance:"Midline alignment affects nasal bridge symmetry."},
    {name:"Maxillary border of nasal bone",latinName:"Margo maxillaris",description:"Lateral border articulating with frontal process of maxilla.",category:"border",boneSurfaceOrRegion:"Lateral edge of nasal bone",exactLocation:"Lateral border joining the frontal process of maxilla",anatomicalOrientation:"Lateral border of nasal bone",relatedStructures:["Frontal process of maxilla","Piriform aperture"],articulations:["Frontal process of maxilla"],sourceIds:[src.nose,src.openstax],clinicalSignificance:"Part of the bony lateral nasal framework."},
  ],
  "ax-face-lacrimal": [
    {name:"Posterior lacrimal crest",latinName:"Crista lacrimalis posterior",description:"Vertical ridge on the lacrimal bone.",category:"crest",boneSurfaceOrRegion:"Lateral/orbital surface of lacrimal bone",exactLocation:"Vertical posterior ridge on the orbital surface, forming the posterior boundary of the lacrimal sac fossa",anatomicalOrientation:"Anterior medial orbital wall",relatedStructures:["Lacrimal sac fossa","Lacrimal sac","Medial palpebral ligament"],ligamentAttachments:["Deep part of medial palpebral ligament attaches along anterior and posterior lacrimal crests"],sourceIds:[src.orbitalAnatomy,src.medialPalpebralLigament],clinicalSignificance:"Attachment landmark for medial canthal tendon and lacrimal surgery."},
    {name:"Lacrimal groove",latinName:"Sulcus lacrimalis",description:"Groove contributing to the lacrimal sac fossa.",category:"groove",boneSurfaceOrRegion:"Anterior part of orbital surface of lacrimal bone",exactLocation:"Vertical groove on the anterior lacrimal bone, adjoining the lacrimal groove of maxilla to form the lacrimal sac fossa",anatomicalOrientation:"Anterior medial orbital wall",relatedStructures:["Lacrimal sac","Nasolacrimal duct","Anterior lacrimal crest of maxilla"],sourceIds:[src.orbitalAnatomy,src.openstax],clinicalSignificance:"Part of the lacrimal drainage fossa; relevant to dacryocystorhinostomy."},
    {name:"Lacrimal hamulus",latinName:"Hamulus lacrimalis",description:"Small hook-like projection at the inferior end of the posterior lacrimal crest.",category:"process",boneSurfaceOrRegion:"Inferior end of posterior lacrimal crest",exactLocation:"Small hook-shaped projection near the inferior end of the posterior lacrimal crest, adjacent to the nasolacrimal canal entrance",anatomicalOrientation:"Inferior medial orbital wall",relatedStructures:["Nasolacrimal canal","Lacrimal sac fossa","Maxillary lacrimal groove"],sourceIds:[src.orbitalAnatomy,src.openstax],clinicalSignificance:"Small variable landmark near the nasolacrimal canal; avoid treating it as a separate bone."},
    {name:"Orbital surface of lacrimal bone",latinName:"Facies orbitalis ossis lacrimalis",description:"Lateral surface forming a small part of medial orbital wall.",category:"surface",boneSurfaceOrRegion:"Lateral surface of lacrimal bone",exactLocation:"Thin orbital-facing surface between the posterior lacrimal crest and ethmoidal articulation",anatomicalOrientation:"Lateral-facing surface within medial orbital wall",relatedStructures:["Lacrimal sac fossa","Orbicularis oculi","Ethmoid bone"],sourceIds:[src.orbitalAnatomy,src.openstax],clinicalSignificance:"Thin bone is relevant to orbital trauma and lacrimal surgery."},
  ],
  "ax-face-palatine": [
    {name:"Perpendicular plate of palatine bone",latinName:"Lamina perpendicularis ossis palatini",description:"Vertical plate contributing to lateral nasal wall and medial orbital wall.",category:"plate",boneSurfaceOrRegion:"Perpendicular part of palatine bone",exactLocation:"Vertical plate ascending from the horizontal plate, forming posterior part of lateral nasal wall",anatomicalOrientation:"Vertical plate; medial surface faces nasal cavity and lateral surface faces pterygopalatine fossa",relatedStructures:["Sphenopalatine foramen","Pyramidal process","Orbital process","Sphenoidal process"],sourceIds:[src.palate,src.openstax],clinicalSignificance:"Relevant to posterior nasal cavity, pterygopalatine fossa and endoscopic approaches."},
    {name:"Pyramidal process of palatine bone",latinName:"Processus pyramidalis ossis palatini",description:"Posterior-inferior projection filling the interval between pterygoid plates.",category:"process",boneSurfaceOrRegion:"Junction of horizontal and perpendicular plates",exactLocation:"Triangular process projecting posteroinferiorly into the interval between medial and lateral pterygoid plates",anatomicalOrientation:"Posterior and inferior projection",relatedStructures:["Pterygoid plates","Greater and lesser palatine canals","Maxillary tuberosity"],muscleAttachments:["Medial pterygoid takes origin in part from the pyramidal process of palatine bone"],sourceIds:[src.palate,src.sphenoid],clinicalSignificance:"Attachment region and structural bridge between palatine and pterygoid processes."},
    {name:"Orbital process of palatine bone",latinName:"Processus orbitalis ossis palatini",description:"Small superior process contributing to posterior orbital floor.",category:"process",boneSurfaceOrRegion:"Superior end of perpendicular plate",exactLocation:"Small superior projection that enters the posterior part of the orbit and contributes a limited area to its floor",anatomicalOrientation:"Superior and lateral projection",relatedStructures:["Orbital floor","Sphenoidal process","Ethmoid and maxilla"],articulations:["Adjacent maxilla, sphenoid, ethmoid and orbital surfaces"],sourceIds:[src.palate,src.openstax],clinicalSignificance:"Small component of posterior orbital floor; relevant to orbital imaging."},
    {name:"Sphenoidal process of palatine bone",latinName:"Processus sphenoidalis ossis palatini",description:"Superior process articulating with sphenoid body.",category:"process",boneSurfaceOrRegion:"Superior end of perpendicular plate",exactLocation:"Thin superior process extending posteromedially to articulate with sphenoid body",anatomicalOrientation:"Superior and medial",relatedStructures:["Sphenopalatine notch","Sphenoid body","Sphenopalatine foramen"],articulations:["Sphenoid bone"],sourceIds:[src.palate,src.openstax],clinicalSignificance:"Contributes to posterior nasal cavity and sphenopalatine foramen boundaries."},
    {name:"Sphenopalatine foramen",latinName:"Foramen sphenopalatinum",description:"Opening from pterygopalatine fossa into nasal cavity.",category:"foramen",boneSurfaceOrRegion:"Superior part of perpendicular plate, between palatine and sphenoid",exactLocation:"Formed by the sphenopalatine notch of palatine bone closed by sphenoid; opens into posterior superior lateral nasal wall",anatomicalOrientation:"Medial opening from pterygopalatine fossa into nasal cavity",relatedStructures:["Sphenopalatine artery","Nasopalatine nerve","Posterior superior lateral nasal nerves"],sourceIds:[src.palate,src.nasalCavity],clinicalSignificance:"Target region for sphenopalatine artery control and posterior epistaxis management."},
    {name:"Lesser palatine foramina",latinName:"Foramina palatina minora",description:"Small openings transmitting lesser palatine neurovascular bundles.",category:"foramen",boneSurfaceOrRegion:"Pyramidal process of palatine bone",exactLocation:"One or more small openings posterior to the greater palatine foramen, transmitting lesser palatine nerves and vessels",anatomicalOrientation:"Inferior oral surface of posterior hard palate",relatedStructures:["Lesser palatine nerves","Lesser palatine vessels","Greater palatine canal"],sourceIds:[src.palate,src.openstax],clinicalSignificance:"Relevant to palatal anesthesia and surgical approaches; number and position vary.",verificationStatus:"variable",verificationNote:"Number and exact position of lesser palatine foramina are variable."},
  ],
  "ax-face-vomer": [
    {name:"Alae of vomer",latinName:"Alae vomeris",description:"Paired superior wings embracing the sphenoidal rostrum.",category:"process",boneSurfaceOrRegion:"Superior border of vomer",exactLocation:"Two thin lateral expansions of the superior border that embrace the rostrum of sphenoid",anatomicalOrientation:"Superior paired projections at posterior nasal septum",relatedStructures:["Sphenoidal rostrum","Sphenoid body","Nasal septum"],articulations:["Sphenoidal rostrum"],sourceIds:[src.nasalCavity,src.openstax],clinicalSignificance:"Contributes to posterior bony nasal septum."},
    {name:"Vomerine groove",latinName:"Sulcus vomeris",description:"Groove on the inferior surface of vomer for the nasopalatine nerve and vessels.",category:"groove",boneSurfaceOrRegion:"Inferior aspect of vomer",exactLocation:"Shallow groove along the inferior vomerine surface in the region of the vomeronasal canal when present",anatomicalOrientation:"Inferior surface of posterior nasal septum",relatedStructures:["Nasopalatine nerve","Sphenopalatine vessels","Vomer"],sourceIds:[src.nasalCavity],clinicalSignificance:"Small neurovascular relationship; presence and prominence vary.",verificationStatus:"variable",verificationNote:"Groove morphology and the associated canal are variable; retained as a variable feature."},
    {name:"Inferior border of vomer",latinName:"Margo inferior vomeris",description:"Inferior edge resting on the nasal crests of maxillae and palatine bones.",category:"border",boneSurfaceOrRegion:"Inferior edge of vomer",exactLocation:"Long inferior border fitting into the nasal crests formed by maxillae anteriorly and palatine bones posteriorly",anatomicalOrientation:"Inferior midline nasal septum",relatedStructures:["Nasal crests of maxillae","Nasal crests of palatine bones","Septal cartilage"],articulations:["Maxillary and palatine nasal crests"],sourceIds:[src.nasalCavity,src.openstax],clinicalSignificance:"Important in septal alignment and septoplasty."},
  ],
  "ax-face-inferior-concha": [
    {name:"Body of inferior nasal concha",latinName:"Corpus conchae nasalis inferioris",description:"Curved scroll-like main part of the independent inferior nasal concha bone.",category:"body",boneSurfaceOrRegion:"Inferior nasal concha",exactLocation:"Long curved plate attached to the lateral nasal wall, with a convex medial surface projecting into nasal cavity",anatomicalOrientation:"Anteroposterior curved shelf; medial surface faces nasal septum",relatedStructures:["Inferior nasal meatus","Lateral nasal wall","Nasal mucosa"],sourceIds:[src.nasalConcha,src.openstax],clinicalSignificance:"Contributes to nasal airflow conditioning; hypertrophy can narrow the nasal airway."},
    {name:"Maxillary process of inferior nasal concha",latinName:"Processus maxillaris conchae nasalis inferioris",description:"Downward projection articulating with maxilla.",category:"process",boneSurfaceOrRegion:"Inferior border of concha",exactLocation:"Small process descending from the inferior concha to articulate with the maxillary conchal crest",anatomicalOrientation:"Inferior projection toward maxilla",relatedStructures:["Maxillary conchal crest","Maxillary sinus medial wall"],articulations:["Maxilla"],sourceIds:[src.nasalConcha,src.openstax],clinicalSignificance:"Part of the lateral nasal wall framework."},
    {name:"Lacrimal process of inferior nasal concha",latinName:"Processus lacrimalis conchae nasalis inferioris",description:"Small anterior process articulating with lacrimal bone and maxilla.",category:"process",boneSurfaceOrRegion:"Anterior part of inferior concha",exactLocation:"Small anterior projection extending superiorly to meet the lacrimal bone and frontal process of maxilla",anatomicalOrientation:"Anterosuperior projection",relatedStructures:["Lacrimal bone","Nasolacrimal canal","Frontal process of maxilla"],articulations:["Lacrimal bone and maxilla"],sourceIds:[src.nasalConcha,src.openstax],clinicalSignificance:"Contributes to the bony nasolacrimal canal boundary."},
    {name:"Ethmoidal process of inferior nasal concha",latinName:"Processus ethmoidalis conchae nasalis inferioris",description:"Small superior process joining uncinate process of ethmoid.",category:"process",boneSurfaceOrRegion:"Superior border of inferior nasal concha",exactLocation:"Small superior projection articulating with the uncinate process of ethmoid",anatomicalOrientation:"Superior projection at lateral nasal wall",relatedStructures:["Uncinate process of ethmoid","Ethmoidal labyrinth"],articulations:["Ethmoid bone"],sourceIds:[src.nasalConcha,src.ethmoid],clinicalSignificance:"Part of the variable ethmoid-concha articulation."},
    {name:"Inferior border of inferior nasal concha",latinName:"Margo inferior conchae nasalis inferioris",description:"Free convex inferior edge of the concha.",category:"border",boneSurfaceOrRegion:"Inferior edge of inferior nasal concha",exactLocation:"Free curved inferior border projecting into the nasal cavity above the floor",anatomicalOrientation:"Inferior free margin",relatedStructures:["Inferior nasal meatus","Nasal cavity floor"],sourceIds:[src.nasalConcha,src.openstax],clinicalSignificance:"Defines the superior boundary of the inferior nasal meatus."},
  ],
};

function createSupplementalLandmark(bone: BoneRecord, item: SupplementalLandmark): import("./types").BoneLandmark {
  return {
    id: bone.id + ".landmark." + slugLandmark(item.name),
    name: item.name,
    latinName: item.latinName,
    description: item.description,
    category: item.category,
    boneSurfaceOrRegion: item.boneSurfaceOrRegion,
    exactLocation: item.exactLocation,
    anatomicalOrientation: item.anatomicalOrientation,
    relatedStructures: item.relatedStructures,
    muscleAttachments: item.muscleAttachments,
    ligamentAttachments: item.ligamentAttachments,
    articulations: item.articulations,
    clinicalSignificance: item.clinicalSignificance,
    sourceIds: item.sourceIds,
    verificationStatus: item.verificationStatus ?? "verified",
    verificationNote: item.verificationNote,
    mappingStatus: "unmapped",
  };
}

function enrichLandmark(landmark: import("./types").BoneLandmark, bone: BoneRecord): import("./types").BoneLandmark {
  const metadata = LANDMARK_METADATA[landmark.name];
  if (!metadata) {
    return {
      ...landmark,
      id: landmark.id ?? bone.id + ".landmark." + slugLandmark(landmark.name),
      verificationStatus: "not-yet-researched",
      mappingStatus: "unmapped",
      verificationNote: "No landmark-specific metadata record has yet been curated; retain as pending rather than infer anatomy.",
    };
  }
  return {
    ...landmark,
    id: bone.id + ".landmark." + slugLandmark(landmark.name),
    latinName: landmark.latinName ?? metadata.latinName,
    category: metadata.category,
    boneSurfaceOrRegion: metadata.boneSurfaceOrRegion,
    exactLocation: metadata.exactLocation,
    anatomicalOrientation: metadata.anatomicalOrientation,
    relatedStructures: metadata.relatedStructures,
    muscleAttachments: metadata.muscleAttachments,
    tendonAttachments: metadata.tendonAttachments,
    fascialAttachments: metadata.fascialAttachments,
    retinacularAttachments: metadata.retinacularAttachments,
    duralAttachments: metadata.duralAttachments,
    ligamentAttachments: metadata.ligamentAttachments,
    articulations: metadata.articulations,
    clinicalSignificance: metadata.clinicalSignificance,
    verificationStatus: metadata.verificationStatus,
    mappingStatus: "unmapped",
    verificationNote: metadata.verificationNote,
    sourceIds: [...new Set([...landmark.sourceIds, ...(metadata.muscleAttachments?.length ? (landmark.name === "Mastoid process" ? [src.scm] : landmark.name === "Supraorbital margin and notch/foramen" ? [src.corrugator] : []) : [])])],
  };
}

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


/**
 * Exact named part matches read directly from public/models/atlas.json (BodyParts3D 4.0).
 * These are candidates only: the mesh geometry, orientation, segmentation and coordinate frame
 * have not yet been independently inspected against a bone reference specimen.
 */
export const SKULL_BONE_MESH_CANDIDATES: Record<string, { meshId: string; fmaConceptId: string; partName: string; system: string }> = {
  "ax-cran-frontal": { meshId: "FJ3200", fmaConceptId: "FMA52734", partName: "Frontal bone", system: "skeletal" },
  "ax-cran-parietal-L": { meshId: "FJ3274", fmaConceptId: "FMA52789", partName: "Left parietal bone", system: "skeletal" },
  "ax-cran-parietal-R": { meshId: "FJ3380", fmaConceptId: "FMA52788", partName: "Right parietal bone", system: "skeletal" },
  "ax-cran-temporal-L": { meshId: "FJ3281", fmaConceptId: "FMA52739", partName: "Left temporal bone", system: "skeletal" },
  "ax-cran-temporal-R": { meshId: "FJ3386", fmaConceptId: "FMA52738", partName: "Right temporal bone", system: "skeletal" },
  "ax-cran-occipital": { meshId: "FJ3309", fmaConceptId: "FMA52735", partName: "Occipital bone", system: "skeletal" },
  "ax-cran-sphenoid": { meshId: "FJ3394", fmaConceptId: "FMA52736", partName: "Sphenoid bone", system: "skeletal" },
  "ax-cran-ethmoid": { meshId: "FJ3199", fmaConceptId: "FMA52740", partName: "Ethmoid", system: "skeletal" },
  "ax-face-mandible": { meshId: "FJ3289", fmaConceptId: "FMA52748", partName: "Mandible", system: "skeletal" },
  "ax-face-vomer": { meshId: "FJ3395", fmaConceptId: "FMA9710", partName: "Vomer", system: "skeletal" },
  "ax-face-maxilla-L": { meshId: "FJ3269", fmaConceptId: "FMA53650", partName: "Left maxilla", system: "skeletal" },
  "ax-face-maxilla-R": { meshId: "FJ3375", fmaConceptId: "FMA53649", partName: "Right maxilla", system: "skeletal" },
  "ax-face-zygomatic-L": { meshId: "FJ3287", fmaConceptId: "FMA52893", partName: "Left zygomatic bone", system: "skeletal" },
  "ax-face-zygomatic-R": { meshId: "FJ3392", fmaConceptId: "FMA52892", partName: "Right zygomatic bone", system: "skeletal" },
  "ax-face-nasal-L": { meshId: "FJ3272", fmaConceptId: "FMA53648", partName: "Left nasal bone", system: "skeletal" },
  "ax-face-nasal-R": { meshId: "FJ3378", fmaConceptId: "FMA53647", partName: "Right nasal bone", system: "skeletal" },
  "ax-face-lacrimal-L": { meshId: "FJ3265", fmaConceptId: "FMA53646", partName: "Left lacrimal bone", system: "sensory" },
  "ax-face-lacrimal-R": { meshId: "FJ3371", fmaConceptId: "FMA53645", partName: "Right lacrimal bone", system: "sensory" },
  "ax-face-palatine-L": { meshId: "FJ3273", fmaConceptId: "FMA53656", partName: "Left palatine bone", system: "skeletal" },
  "ax-face-palatine-R": { meshId: "FJ3379", fmaConceptId: "FMA53655", partName: "Right palatine bone", system: "skeletal" },
  "ax-face-inferior-concha-L": { meshId: "FJ3263", fmaConceptId: "FMA54738", partName: "Left inferior nasal concha", system: "respiratory" },
  "ax-face-inferior-concha-R": { meshId: "FJ3369", fmaConceptId: "FMA54737", partName: "Right inferior nasal concha", system: "respiratory" },
};

export const SKULL_STAGE_1_SOURCE_IDS = Object.values(src);

export const SKULL_STAGE_1_SOURCES: BoneSource[] = [
  { id: src.bodyParts3d, title: "BodyParts3D 4.0 anatomical mesh dataset", publisher: "Database Center for Life Science (DBCLS)", url: "https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html", scope: "Source dataset for exact mesh names, mesh IDs and associated FMA concept IDs in public/models/atlas.json; name matching is candidate-level only and does not validate mesh geometry, orientation or coordinate frame." },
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
    const meshCandidate = SKULL_BONE_MESH_CANDIDATES[bone.id];
    if (meshCandidate) {
      bone.modelMapping = {
        status: "candidate-unverified",
        fmaConceptIds: [meshCandidate.fmaConceptId],
        meshIds: [meshCandidate.meshId],
        sourceVersion: "BodyParts3D 4.0",
        sourcePartNames: [meshCandidate.partName],
        sourceSystems: [meshCandidate.system],
        note: "Exact named part and FMA concept are present in public/models/atlas.json (BodyParts3D 4.0). Candidate only: mesh geometry, bone boundaries, orientation, laterality in 3D space and coordinate frame have not yet been independently validated.",
      };
      if (!bone.sourceIds.includes(src.bodyParts3d)) bone.sourceIds.push(src.bodyParts3d);
    } else {
      bone.modelMapping = {
        status: "unmapped",
        fmaConceptIds: [],
        meshIds: [],
        note: "No exact named candidate is registered for this individual skull bone.",
      };
    }
    bone.details = structuredClone(details);
    const curatedLandmarks = (bone.details.importantLandmarks.value ?? []).map(landmark => enrichLandmark(landmark, bone));
    const supplementalLandmarks = SUPPLEMENTAL_LANDMARKS[baseId] ?? [];
    const existingNames = new Set(curatedLandmarks.map(landmark => landmark.name));
    const additional = supplementalLandmarks
      .filter(item => !existingNames.has(item.name))
      .map(item => createSupplementalLandmark(bone, item));
    bone.details.importantLandmarks.value = [...curatedLandmarks, ...additional];
    bone.sourceIds = [...new Set([...bone.sourceIds, ...(bone.details.importantLandmarks.value ?? []).flatMap(landmark => landmark.sourceIds), ...SKULL_STAGE_1_SOURCE_IDS.filter((id) => {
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
