export type BoneDivision = "axial" | "appendicular";
export type BoneSide = "left" | "right" | "unpaired";
export type BoneType = "long" | "short" | "flat" | "irregular" | "sesamoid" | "pneumatic" | "sutural" | "specialized";
export type ResearchStatus = "verified" | "not-yet-researched" | "not-applicable" | "variable" | "source-conflict";

export interface ResearchField<T> {
  status: ResearchStatus;
  value?: T;
  note?: string;
  sourceIds?: string[];
}

export type LandmarkCategory = "head" | "neck" | "body" | "shaft" | "base" | "apex" | "surface" | "border" | "angle" | "process" | "tuberosity" | "tubercle" | "crest" | "line" | "ridge" | "fossa" | "groove" | "notch" | "foramen" | "canal" | "condyle" | "epicondyle" | "facet" | "spine" | "sinus" | "articular-surface" | "plate" | "composite-regional-reference" | "anatomical-space";
export type LandmarkMappingStatus = "mapped-and-verified" | "candidate-unverified" | "unmapped";

export interface BoneLandmark {
  /** Stable, bone-local identifier; add only when curated and validated. */
  id?: string;
  name: string;
  latinName?: string;
  description?: string;
  category?: LandmarkCategory;
  /** Named bone surface/part carrying the landmark; not a guessed coordinate. */
  boneSurfaceOrRegion?: string;
  /** Precise named region/surface; do not substitute guessed coordinates. */
  exactLocation?: string;
  anatomicalOrientation?: string;
  relatedStructures?: string[];
  muscleAttachments?: string[];
  tendonAttachments?: string[];
  fascialAttachments?: string[];
  retinacularAttachments?: string[];
  duralAttachments?: string[];
  ligamentAttachments?: string[];
  articulations?: string[];
  clinicalSignificance?: string;
  verificationStatus?: ResearchStatus;
  mappingStatus?: LandmarkMappingStatus;
  verificationNote?: string;
  /** 3D coordinates are intentionally absent until mesh identity and coordinate frame are verified. */
  sourceIds: string[];
}

export interface BoneAttachments {
  muscleAttachments: ResearchField<string[]>;
  ligamentAttachments: ResearchField<string[]>;
  articulations: ResearchField<string[]>;
  jointNames: ResearchField<string[]>;
}

export interface BoneClinicalProfile {
  clinicalAnatomy: ResearchField<string[]>;
  commonFracturesAndInjuries: ResearchField<string[]>;
  surgicalAnatomy: ResearchField<string[]>;
  physiotherapyRelevance: ResearchField<string[]>;
}

export interface BoneDetails {
  positionAndOrientation: ResearchField<string>;
  surfacesAndBorders: ResearchField<string[]>;
  processesFossaeForaminaAndCondyles: ResearchField<string[]>;
  importantLandmarks: ResearchField<BoneLandmark[]>;
  attachments: BoneAttachments;
  bloodSupply: ResearchField<string[]>;
  nerveRelationships: ResearchField<string[]>;
  biomechanicalFunctions: ResearchField<string[]>;
  clinical: BoneClinicalProfile;
}

export interface BoneSource {
  id: string;
  title: string;
  publisher: string;
  url: string;
  scope: string;
}

export interface BoneRecord {
  id: string;
  pairGroup: string | null;
  englishName: string;
  hindiName: string;
  latinName: string;
  division: BoneDivision;
  category: string;
  region: string;
  side: BoneSide;
  boneType: BoneType;
  details: BoneDetails;
  sourceIds: string[];
  modelMapping: {
    status: "mapped-and-verified" | "candidate-unverified" | "unmapped";
    fmaConceptIds: string[];
    meshIds: string[];
    sourceVersion?: string;
    sourcePartNames?: string[];
    sourceSystems?: string[];
    note: string;
  };
}

export interface BoneDatabase {
  title: string;
  convention: string;
  totalExpected: 206;
  divisionTotals: { axial: 80; appendicular: 126 };
  records: BoneRecord[];
  sources: BoneSource[];
}
