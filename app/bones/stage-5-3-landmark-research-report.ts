// Stage 5.3 inventory and evidence-readiness audit.
// This report measures the existing skull landmark records; it does not imply exhaustive landmark enumeration.
// @ts-ignore Node.js native TypeScript stripping requires the explicit .ts extension at runtime.
import { BONE_DATABASE } from "./bone-database.ts";

const EXPECTED_SKULL_BONE_IDS = [
  "ax-cran-frontal",
  "ax-cran-parietal-L", "ax-cran-parietal-R",
  "ax-cran-temporal-L", "ax-cran-temporal-R",
  "ax-cran-occipital", "ax-cran-sphenoid", "ax-cran-ethmoid",
  "ax-face-mandible", "ax-face-vomer",
  "ax-face-maxilla-L", "ax-face-maxilla-R",
  "ax-face-zygomatic-L", "ax-face-zygomatic-R",
  "ax-face-nasal-L", "ax-face-nasal-R",
  "ax-face-lacrimal-L", "ax-face-lacrimal-R",
  "ax-face-palatine-L", "ax-face-palatine-R",
  "ax-face-inferior-concha-L", "ax-face-inferior-concha-R",
] as const;

const SOURCE_IDS = new Set(BONE_DATABASE.sources.map(source => source.id));
const skullBones = EXPECTED_SKULL_BONE_IDS.map(id => BONE_DATABASE.records.find(bone => bone.id === id)!).filter(Boolean);
const boneRows = skullBones.map(bone => {
  const landmarks = bone.details.importantLandmarks.value ?? [];
  const sourceValidLandmarks = landmarks.filter(landmark =>
    landmark.sourceIds.length > 0 && landmark.sourceIds.every(id => SOURCE_IDS.has(id))
  ).length;
  const structured = landmarks.filter(landmark =>
    Boolean(landmark.exactLocation || landmark.anatomicalOrientation ||
      landmark.relatedStructures?.length || landmark.muscleAttachments?.length || landmark.tendonAttachments?.length ||
      landmark.fascialAttachments?.length || landmark.retinacularAttachments?.length || landmark.duralAttachments?.length || landmark.ligamentAttachments?.length || landmark.articulations?.length ||
      landmark.clinicalSignificance)
  ).length;
  return {
    boneId: bone.id,
    name: bone.englishName,
    side: bone.side,
    landmarkEntries: landmarks.length,
    structuredLandmarkEntries: structured,
    sourceValidLandmarkEntries: sourceValidLandmarks,
    landmarksWithoutStableId: landmarks.filter(landmark => !landmark.id).length,
    landmarksWithoutDescription: landmarks.filter(landmark => !landmark.description?.trim()).length,
    landmarkFieldStatus: bone.details.importantLandmarks.status,
    mappingStatus: bone.modelMapping.status,
    candidateMeshIds: bone.modelMapping.meshIds,
    candidateFmaConceptIds: bone.modelMapping.fmaConceptIds,
    candidateMeshNames: bone.modelMapping.sourcePartNames ?? [],
  };
});

const skullLandmarks = skullBones.flatMap(bone => bone.details.importantLandmarks.value ?? []);
const totalLandmarks = boneRows.reduce((sum, row) => sum + row.landmarkEntries, 0);
const landmarkVerificationStatusCounts = Object.fromEntries(
  ["verified", "variable", "not-applicable", "not-yet-researched", "source-conflict"].map(status =>
    [status, skullLandmarks.filter(landmark => (landmark.verificationStatus ?? "not-yet-researched") === status).length]
  )
);
const landmarkMappingStatusCounts = Object.fromEntries(
  ["mapped-and-verified", "candidate-unverified", "unmapped"].map(status =>
    [status, skullLandmarks.filter(landmark => (landmark.mappingStatus ?? "unmapped") === status).length]
  )
);
const duplicateLandmarkIds = skullBones.flatMap(bone => {
  const ids = (bone.details.importantLandmarks.value ?? []).map(landmark => landmark.id).filter(Boolean);
  return ids.filter((id, index) => ids.indexOf(id) !== index).map(id => bone.id + ":" + id);
});
const missingStructuredMetadata = skullLandmarks.filter(landmark =>
  !landmark.id || !landmark.name.trim() || !landmark.description?.trim() ||
  !landmark.category || !landmark.boneSurfaceOrRegion?.trim() ||
  !landmark.exactLocation?.trim() || !landmark.anatomicalOrientation?.trim() ||
  !landmark.verificationStatus || !landmark.mappingStatus
).length;
const structuredLandmarks = boneRows.reduce((sum, row) => sum + row.structuredLandmarkEntries, 0);
const sourceValidLandmarks = boneRows.reduce((sum, row) => sum + row.sourceValidLandmarkEntries, 0);

export const STAGE_5_3_LANDMARK_RESEARCH_REPORT = {
  stage: "5.3",
  title: "Skull and facial bone landmark research inventory",
  scope: "22 individual cranial and facial bone records",
  expectedBoneRecords: 22,
  inspectedBoneRecords: skullBones.length,
  missingBoneIds: EXPECTED_SKULL_BONE_IDS.filter(id => !BONE_DATABASE.records.some(bone => bone.id === id)),
  landmarkEntries: totalLandmarks,
  structuredLandmarkEntries: structuredLandmarks,
  landmarkVerificationStatusCounts,
  landmarkMappingStatusCounts,
  duplicateLandmarkIds,
  landmarksMissingRequiredMetadata: missingStructuredMetadata,
  landmarksWithLatinNames: skullLandmarks.filter(landmark => Boolean(landmark.latinName)).length,
  landmarksWithDirectMuscleAttachments: skullLandmarks.filter(landmark => Boolean(landmark.muscleAttachments?.length)).length,
  landmarksWithTendonAttachments: skullLandmarks.filter(landmark => Boolean(landmark.tendonAttachments?.length)).length,
  landmarksWithFascialAttachments: skullLandmarks.filter(landmark => Boolean(landmark.fascialAttachments?.length)).length,
  landmarksWithDuralAttachments: skullLandmarks.filter(landmark => Boolean(landmark.duralAttachments?.length)).length,
  landmarksWithDirectLigamentAttachments: skullLandmarks.filter(landmark => Boolean(landmark.ligamentAttachments?.length)).length,
  landmarksWithArticulations: skullLandmarks.filter(landmark => Boolean(landmark.articulations?.length)).length,
  landmarksWithClinicalSignificance: skullLandmarks.filter(landmark => Boolean(landmark.clinicalSignificance)).length,
  landmarksWithValidRegisteredSources: sourceValidLandmarks,
  landmarksWithoutStableId: boneRows.reduce((sum, row) => sum + row.landmarksWithoutStableId, 0),
  landmarksWithoutDescription: boneRows.reduce((sum, row) => sum + row.landmarksWithoutDescription, 0),
  structuredMetadataCoveragePercent: totalLandmarks === 0 ? 0 : Math.round(structuredLandmarks / totalLandmarks * 100),
  sourceReferenceCoveragePercent: totalLandmarks === 0 ? 0 : Math.round(sourceValidLandmarks / totalLandmarks * 100),
  bonesWithNoLandmarkEntries: boneRows.filter(row => row.landmarkEntries === 0).length,
  bonesWithPendingLandmarkField: boneRows.filter(row => row.landmarkFieldStatus === "not-yet-researched").length,
  modelAssetAudit: {
    source: "BodyParts3D",
    version: "BodyParts3D 4.0",
    meshCount: 2234,
    conceptCount: 3432,
    triangleCount: 2288268,
    sourcePopulation: "Adult male reference anatomy",
    sourceLicense: "CC BY 4.0",
    candidateBoneMeshes: boneRows.filter(row => row.mappingStatus === "candidate-unverified").length,
    sourceFile: "public/models/atlas.json",
    sourceCoordinateFrame: "millimetres, Z-up",
    viewerCoordinateFrame: "metres, Y-up",
    converterTransform: {
      x: "x * 0.001",
      y: "z * 0.001 + 0.0781112",
      z: "-y * 0.001 - 0.1",
    },
    transformDefinition: "scripts/convert-anatomy.py",
    coordinateFrameIndependentlyValidated: false,
  },
  mappingReadiness: {
    candidateBoneMeshes: boneRows.filter(row => row.mappingStatus === "candidate-unverified").length,
    verifiedBoneMeshes: boneRows.filter(row => row.mappingStatus === "mapped-and-verified").length,
    unmappedBoneRecords: boneRows.filter(row => row.mappingStatus === "unmapped").length,
    landmarkMeshMappings: 0,
    landmarkCoordinates: 0,
    coordinateFrameEstablishedForLandmarks: false,
    landmarkCoordinatesGenerated: false,
    note: "Mesh and FMA identifiers are exact-name candidates copied from atlas.json; no landmark-to-mesh coordinate registration or independent geometric validation has been completed.",
  },
  mappedBoneRecords: boneRows.filter(row => row.mappingStatus === "mapped-and-verified").length,
  candidateBoneMeshMappings: boneRows.filter(row => row.mappingStatus === "candidate-unverified").length,
  unmappedBoneRecords: boneRows.filter(row => row.mappingStatus === "unmapped").length,
  mappedLandmarkRecords: landmarkMappingStatusCounts["mapped-and-verified"],
  candidateLandmarkMappings: landmarkMappingStatusCounts["candidate-unverified"],
  unmappedLandmarkRecords: landmarkMappingStatusCounts.unmapped,
  boneRows,
  limitations: [
    "This is an inventory of currently stored landmark entries, not proof that all named landmarks on each bone have been enumerated.",
    "Structured metadata coverage measures populated optional fields only; it is not an anatomical completeness score.",
    "A registered source reference is not equivalent to independent expert verification of each landmark claim.",
    "No per-landmark 3D mesh identity or coordinate is asserted by this report.",
    "Paired bones are represented as separate left and right records; existing shared profile content must still be checked for laterality-specific anatomy.",
  ],
} as const;
