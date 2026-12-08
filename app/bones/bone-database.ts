import type { BoneDatabase, BoneLandmark, BoneRecord, BoneSide, BoneType, ResearchField } from "./types";
// @ts-ignore Node.js native TypeScript stripping requires the explicit .ts extension at runtime.
export { STAGE_4B1_SKULL_AUDIT } from "./stage-4b1-skull-audit.ts";
// @ts-ignore Node.js native TypeScript stripping requires the explicit .ts extension at runtime.
export { STAGE_4B2_AXIAL_AUDIT } from "./stage-4b2-axial-audit.ts";
// @ts-ignore Node.js native TypeScript stripping requires the explicit .ts extension at runtime.
export { STAGE_4B3_UPPER_LIMB_AUDIT } from "./stage-4b3-upper-limb-audit.ts";
// @ts-ignore Node.js native TypeScript stripping requires the explicit .ts extension at runtime.
export { STAGE_4B4_LOWER_LIMB_AUDIT } from "./stage-4b4-lower-limb-audit.ts";
// @ts-ignore Node.js native TypeScript stripping requires the explicit .ts extension at runtime.
export { STAGE_4B_AUDIT_REPORT } from "./stage-4b-audit-report.ts";
// @ts-ignore Node.js native TypeScript stripping requires the explicit .ts extension at runtime.
import { applySkullStageOneResearch, SKULL_STAGE_1_SOURCES } from "./skull-research-stage-1.ts";
// @ts-ignore Node.js native TypeScript stripping requires the explicit .ts extension at runtime.
import { applyStageTwoResearch, STAGE_2_SOURCES } from "./stage-2-research.ts";
// @ts-ignore Node.js native TypeScript stripping requires the explicit .ts extension at runtime.
import { applyStageThreeAResearch, STAGE_3A_SOURCES } from "./stage-3a-thoracic-cage.ts";
// @ts-ignore Node.js native TypeScript stripping requires the explicit .ts extension at runtime.
import { applyStageThreeBResearch, STAGE_3B_SOURCES } from "./stage-3b-upper-limb.ts";
// @ts-ignore Node.js native TypeScript stripping requires the explicit .ts extension at runtime.
import { applyStageThreeCDResearch, STAGE_3CD_SOURCES } from "./stage-3cd-pelvis-lower-limb.ts";

const SOURCES = {
  seer: "seer-skeleton-divisions",
  openstax: "openstax-skeletal-divisions",
  statpearls: "statpearls-appendicular-skeleton",
  fipat: "fipat-terminologia-anatomica",
} as const;

const pending = <T,>(note = "Not yet individually curated; do not infer or display as verified."): ResearchField<T> => ({
  status: "not-yet-researched",
  note,
});

function emptyDetails() {
  return {
    positionAndOrientation: pending<string>(),
    surfacesAndBorders: pending<string[]>(),
    processesFossaeForaminaAndCondyles: pending<string[]>(),
    importantLandmarks: pending<BoneLandmark[]>(),
    attachments: {
      muscleAttachments: pending<string[]>(),
      ligamentAttachments: pending<string[]>(),
      articulations: pending<string[]>(),
      jointNames: pending<string[]>(),
    },
    bloodSupply: pending<string[]>("Direct osseous vascular supply has not yet been researched for this individual bone."),
    nerveRelationships: pending<string[]>(),
    biomechanicalFunctions: pending<string[]>(),
    clinical: {
      clinicalAnatomy: pending<string[]>(),
      commonFracturesAndInjuries: pending<string[]>(),
      surgicalAnatomy: pending<string[]>(),
      physiotherapyRelevance: pending<string[]>(),
    },
  };
}

type Seed = {
  id: string; name: string; hindi: string; latin?: string;
  division: "axial" | "appendicular"; category: string; region: string;
  side?: BoneSide; type: BoneType; pairGroup?: string | null;
};

const records: BoneRecord[] = [];
function add(seed: Seed) {
  records.push({
    id: seed.id,
    pairGroup: seed.pairGroup ?? null,
    englishName: seed.name,
    hindiName: seed.hindi,
    latinName: seed.latin ?? seed.name,
    division: seed.division,
    category: seed.category,
    region: seed.region,
    side: seed.side ?? "unpaired",
    boneType: seed.type,
    details: emptyDetails(),
    sourceIds: [SOURCES.seer, SOURCES.openstax, SOURCES.fipat],
    modelMapping: {
      status: "unmapped",
      fmaConceptIds: [],
      meshIds: [],
      note: "No exact named model part has been confirmed for this bone in the current mapping pass; no identifiers or coordinates are inferred.",
    },
  });
}
function one(id: string, name: string, hindi: string, division: Seed["division"], category: string, region: string, type: BoneType, latin?: string) {
  add({ id, name, hindi, division, category, region, type, latin });
}
function pair(id: string, name: string, hindi: string, division: Seed["division"], category: string, region: string, type: BoneType, latin?: string) {
  add({ id: id + "-L", name: "Left " + name, hindi: "बायाँ " + hindi, latin: latin ?? "Left " + name, division, category, region, side: "left", type, pairGroup: id });
  add({ id: id + "-R", name: "Right " + name, hindi: "दायाँ " + hindi, latin: latin ?? "Right " + name, division, category, region, side: "right", type, pairGroup: id });
}

// AXIAL SKELETON — 80
// Cranial bones — 8
one("ax-cran-frontal", "Frontal bone", "ललाट अस्थि", "axial", "Cranial bones", "Skull", "flat", "Os frontale");
pair("ax-cran-parietal", "Parietal bone", "पार्श्विका अस्थि", "axial", "Cranial bones", "Skull", "flat", "Os parietale");
pair("ax-cran-temporal", "Temporal bone", "कनपटी अस्थि", "axial", "Cranial bones", "Skull", "irregular", "Os temporale");
one("ax-cran-occipital", "Occipital bone", "पश्चकपाल अस्थि", "axial", "Cranial bones", "Skull", "flat", "Os occipitale");
one("ax-cran-sphenoid", "Sphenoid bone", "कीलाकार अस्थि", "axial", "Cranial bones", "Skull", "irregular", "Os sphenoidale");
one("ax-cran-ethmoid", "Ethmoid bone", "झर्झरिका अस्थि", "axial", "Cranial bones", "Skull", "irregular", "Os ethmoidale");

// Facial bones — 14
one("ax-face-mandible", "Mandible", "निचला जबड़ा", "axial", "Facial bones", "Skull", "irregular", "Mandibula");
one("ax-face-vomer", "Vomer", "हल-अस्थि", "axial", "Facial bones", "Skull", "flat", "Vomer");
pair("ax-face-maxilla", "Maxilla", "ऊपरी जबड़े की अस्थि", "axial", "Facial bones", "Skull", "irregular", "Maxilla");
pair("ax-face-zygomatic", "Zygomatic bone", "गण्डास्थि", "axial", "Facial bones", "Skull", "irregular", "Os zygomaticum");
pair("ax-face-nasal", "Nasal bone", "नासिका अस्थि", "axial", "Facial bones", "Skull", "flat", "Os nasale");
pair("ax-face-lacrimal", "Lacrimal bone", "अश्रु अस्थि", "axial", "Facial bones", "Skull", "flat", "Os lacrimale");
pair("ax-face-palatine", "Palatine bone", "तालु अस्थि", "axial", "Facial bones", "Skull", "irregular", "Os palatinum");
pair("ax-face-inferior-concha", "Inferior nasal concha", "अधो नासिका शंख", "axial", "Facial bones", "Skull", "irregular", "Concha nasalis inferior");

// Auditory ossicles — 6
for (const [key, en, hi, la] of [
  ["malleus", "Malleus", "हथौड़ा अस्थिका", "Malleus"],
  ["incus", "Incus", "निहाई अस्थिका", "Incus"],
  ["stapes", "Stapes", "रकाब अस्थिका", "Stapes"],
] as const) pair("ax-ossicle-" + key, en, hi, "axial", "Auditory ossicles", "Middle ear", "specialized", la);

// Hyoid — 1
one("ax-hyoid", "Hyoid bone", "जिह्वास्थि", "axial", "Hyoid", "Neck", "irregular", "Os hyoideum");

// Vertebral column — 26
for (let n = 1; n <= 7; n++) {
  const label = n === 1 ? "Atlas (C1)" : n === 2 ? "Axis (C2)" : "Cervical vertebra C" + n;
  one("ax-vertebra-c" + n, label, n === 1 ? "एटलस कशेरुका" : n === 2 ? "एक्सिस कशेरुका" : "ग्रीवा कशेरुका " + n, "axial", "Vertebral column", "Cervical spine", "irregular", n === 1 ? "Atlas" : n === 2 ? "Axis" : "Vertebra cervicalis " + n);
}
for (let n = 1; n <= 12; n++) one("ax-vertebra-t" + n, "Thoracic vertebra T" + n, "वक्षीय कशेरुका " + n, "axial", "Vertebral column", "Thoracic spine", "irregular", "Vertebra thoracica " + n);
for (let n = 1; n <= 5; n++) one("ax-vertebra-l" + n, "Lumbar vertebra L" + n, "कटि कशेरुका " + n, "axial", "Vertebral column", "Lumbar spine", "irregular", "Vertebra lumbalis " + n);
one("ax-sacrum", "Sacrum", "त्रिकास्थि", "axial", "Vertebral column", "Sacral spine", "irregular", "Os sacrum");
one("ax-coccyx", "Coccyx", "अनुत्रिकास्थि", "axial", "Vertebral column", "Coccygeal spine", "irregular", "Os coccygis");

// Thoracic cage — 25
one("ax-sternum", "Sternum", "उरोस्थि", "axial", "Thoracic cage", "Thorax", "flat", "Sternum");
for (let n = 1; n <= 12; n++) pair("ax-rib-" + n, "Rib " + n, "पसली " + n, "axial", "Thoracic cage", "Thorax", "flat", "Costa " + n);

// APPENDICULAR SKELETON — 126
// Pectoral girdle — 4
pair("ap-clavicle", "Clavicle", "हंसली", "appendicular", "Pectoral girdle", "Shoulder", "long", "Clavicula");
pair("ap-scapula", "Scapula", "अंसफलक", "appendicular", "Pectoral girdle", "Shoulder", "flat", "Scapula");

// Upper limbs — 60
pair("ap-humerus", "Humerus", "प्रगंडिका", "appendicular", "Upper limb", "Arm", "long", "Humerus");
pair("ap-radius", "Radius", "त्रिज्यास्थि", "appendicular", "Upper limb", "Forearm", "long", "Radius");
pair("ap-ulna", "Ulna", "अल्ना अस्थि", "appendicular", "Upper limb", "Forearm", "long", "Ulna");
const carpalNames = [
  ["scaphoid", "Scaphoid", "नौकाकार अस्थि", "Os scaphoideum"],
  ["lunate", "Lunate", "अर्धचंद्राकार अस्थि", "Os lunatum"],
  ["triquetrum", "Triquetrum", "त्रिकोणीय अस्थि", "Os triquetrum"],
  ["pisiform", "Pisiform", "मटराकार अस्थि", "Os pisiforme"],
  ["trapezium", "Trapezium", "बहुफलकाकार अस्थि", "Os trapezium"],
  ["trapezoid", "Trapezoid", "लघु बहुफलकाकार अस्थि", "Os trapezoideum"],
  ["capitate", "Capitate", "शीर्षाकार अस्थि", "Os capitatum"],
  ["hamate", "Hamate", "अंकुशाकार अस्थि", "Os hamatum"],
] as const;
for (const [key, en, hi, la] of carpalNames) pair("ap-carpal-" + key, en, hi, "appendicular", "Carpal bones", "Wrist", "short", la);
for (let n = 1; n <= 5; n++) pair("ap-metacarpal-" + n, "Metacarpal " + n, "करभ-अस्थि " + n, "appendicular", "Metacarpals", "Hand", "long", "Os metacarpale " + n);
for (let digit = 1; digit <= 5; digit++) {
  const phalanges = digit === 1 ? [["proximal", "Proximal phalanx", "निकटस्थ अंगुल्यस्थि"], ["distal", "Distal phalanx", "दूरस्थ अंगुल्यस्थि"]] as const
    : [["proximal", "Proximal phalanx", "निकटस्थ अंगुल्यस्थि"], ["middle", "Middle phalanx", "मध्य अंगुल्यस्थि"], ["distal", "Distal phalanx", "दूरस्थ अंगुल्यस्थि"]] as const;
  for (const [segment, label, hindi] of phalanges) pair("ap-hand-digit-" + digit + "-" + segment, label + " of digit " + digit, hindi + " (हाथ की अंगुली " + digit + ")", "appendicular", "Hand phalanges", "Hand", "long", "Phalanx proximalis/media/distalis digiti manus");
}

// Pelvic girdle — 2
pair("ap-hip-bone", "Hip bone", "नितंब अस्थि", "appendicular", "Pelvic girdle", "Pelvis", "irregular", "Os coxae");

// Lower limbs — 60
pair("ap-femur", "Femur", "जांघ की अस्थि", "appendicular", "Lower limb", "Thigh", "long", "Femur");
pair("ap-patella", "Patella", "जानुपटेला", "appendicular", "Lower limb", "Knee", "sesamoid", "Patella");
pair("ap-tibia", "Tibia", "जंघास्थि", "appendicular", "Lower limb", "Leg", "long", "Tibia");
pair("ap-fibula", "Fibula", "अनुजंघास्थि", "appendicular", "Lower limb", "Leg", "long", "Fibula");
const tarsalNames = [
  ["talus", "Talus", "टैलस अस्थि", "Talus"],
  ["calcaneus", "Calcaneus", "एड़ी की अस्थि", "Calcaneus"],
  ["navicular", "Navicular", "नौकाकार पाद-अस्थि", "Os naviculare"],
  ["cuboid", "Cuboid", "घनाकार अस्थि", "Os cuboideum"],
  ["medial-cuneiform", "Medial cuneiform", "मध्यवर्ती कीलाकार अस्थि", "Os cuneiforme mediale"],
  ["intermediate-cuneiform", "Intermediate cuneiform", "मध्य कीलाकार अस्थि", "Os cuneiforme intermedium"],
  ["lateral-cuneiform", "Lateral cuneiform", "पार्श्व कीलाकार अस्थि", "Os cuneiforme laterale"],
] as const;
for (const [key, en, hi, la] of tarsalNames) pair("ap-tarsal-" + key, en, hi, "appendicular", "Tarsal bones", "Foot", "short", la);
for (let n = 1; n <= 5; n++) pair("ap-metatarsal-" + n, "Metatarsal " + n, "प्रपद-अस्थि " + n, "appendicular", "Metatarsals", "Foot", "long", "Os metatarsale " + n);
for (let digit = 1; digit <= 5; digit++) {
  const phalanges = digit === 1 ? [["proximal", "Proximal phalanx", "निकटस्थ अंगुल्यस्थि"], ["distal", "Distal phalanx", "दूरस्थ अंगुल्यस्थि"]] as const
    : [["proximal", "Proximal phalanx", "निकटस्थ अंगुल्यस्थि"], ["middle", "Middle phalanx", "मध्य अंगुल्यस्थि"], ["distal", "Distal phalanx", "दूरस्थ अंगुल्यस्थि"]] as const;
  for (const [segment, label, hindi] of phalanges) pair("ap-foot-digit-" + digit + "-" + segment, label + " of toe " + digit, hindi + " (पैर की अंगुली " + digit + ")", "appendicular", "Foot phalanges", "Foot", "long", "Phalanx proximalis/media/distalis digiti pedis");
}

// Stage 2 research applies only to the existing 33 ossicle, hyoid and vertebral records.
export const STAGE_2_REPORT = applyStageTwoResearch(records);

// Stage 1 research is applied only to the eight cranial and fourteen facial bone records.
export const SKULL_STAGE_1_REPORT = applySkullStageOneResearch(records);

// Stage 3A: sternum and all individual ribs.
export const STAGE_3A_REPORT = applyStageThreeAResearch(records);
// Stage 3B: pectoral girdle, upper limb and hand.
export const STAGE_3B_REPORT = applyStageThreeBResearch(records);
// Stages 3C/3D: fused hip bones and lower limb.
export const STAGE_3CD_REPORT = applyStageThreeCDResearch(records);

export const BONE_DATABASE: BoneDatabase = {
  title: "Run To Win — Adult Human Bone Master Database",
  convention: "Conventional adult human skeleton: 206 counted bones. Fused adult units (sacrum, coccyx and each hip bone) are counted as one bone each. Anatomical variants and accessory bones are outside the 206 baseline.",
  totalExpected: 206,
  divisionTotals: { axial: 80, appendicular: 126 },
  records,
  sources: [
    {
      id: SOURCES.seer,
      title: "Divisions of the Skeleton",
      publisher: "U.S. National Cancer Institute, SEER Training",
      url: "https://training.seer.cancer.gov/anatomy/skeletal/divisions/",
      scope: "Adult 206-bone count and axial/appendicular division; category inventory.",
    },
    {
      id: SOURCES.openstax,
      title: "7.1 Divisions of the Skeletal System",
      publisher: "OpenStax, Anatomy and Physiology 2e",
      url: "https://openstax.org/books/anatomy-and-physiology-2e/pages/7-1-divisions-of-the-skeletal-system",
      scope: "Adult count, fusion convention, axial and appendicular components.",
    },
    {
      id: SOURCES.statpearls,
      title: "Anatomy, Appendicular Skeleton",
      publisher: "StatPearls / NCBI Bookshelf",
      url: "https://www.ncbi.nlm.nih.gov/books/NBK535397/",
      scope: "Appendicular component counts and limb bone groups.",
    },
    {
      id: SOURCES.fipat,
      title: "Terminologia Anatomica, 2nd edition (TA2)",
      publisher: "FIPAT / International Federation of Associations of Anatomists",
      url: "https://ifaa.net/committees/anatomical-terminology-fipat/fipat-ifaa-terminologies/",
      scope: "International anatomical nomenclature reference; detailed term-level curation remains pending.",
    },
    ...SKULL_STAGE_1_SOURCES,
    ...STAGE_2_SOURCES,
    ...STAGE_3A_SOURCES,
    ...STAGE_3B_SOURCES,
    ...STAGE_3CD_SOURCES,
  ],
};

export const getBoneById = (id: string) => BONE_DATABASE.records.find((bone) => bone.id === id);
export const getBonesByDivision = (division: "axial" | "appendicular") =>
  BONE_DATABASE.records.filter((bone) => bone.division === division);
