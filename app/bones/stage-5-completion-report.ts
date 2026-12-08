// @ts-ignore Node.js native TypeScript stripping requires the explicit .ts extension at runtime.
import { BONE_DATABASE } from "./bone-database.ts";
import type { BoneRecord, ResearchField, ResearchStatus } from "./types";

export const STAGE_5_FIELD_LABELS = [
  "positionAndOrientation",
  "surfacesAndBorders",
  "processesFossaeForaminaAndCondyles",
  "importantLandmarks",
  "muscleAttachments",
  "ligamentAttachments",
  "articulations",
  "jointNames",
  "bloodSupply",
  "nerveRelationships",
  "biomechanicalFunctions",
  "clinicalAnatomy",
  "commonFracturesAndInjuries",
  "surgicalAnatomy",
  "physiotherapyRelevance",
] as const;

const fieldsFor = (bone: BoneRecord): ResearchField<unknown>[] => [
  bone.details.positionAndOrientation,
  bone.details.surfacesAndBorders,
  bone.details.processesFossaeForaminaAndCondyles,
  bone.details.importantLandmarks,
  bone.details.attachments.muscleAttachments,
  bone.details.attachments.ligamentAttachments,
  bone.details.attachments.articulations,
  bone.details.attachments.jointNames,
  bone.details.bloodSupply,
  bone.details.nerveRelationships,
  bone.details.biomechanicalFunctions,
  bone.details.clinical.clinicalAnatomy,
  bone.details.clinical.commonFracturesAndInjuries,
  bone.details.clinical.surgicalAnatomy,
  bone.details.clinical.physiotherapyRelevance,
];

const statuses: ResearchStatus[] = [
  "verified",
  "variable",
  "not-applicable",
  "not-yet-researched",
  "source-conflict",
];

const fieldStatusTotals = Object.fromEntries(
  statuses.map(status => [status, 0]),
) as Record<ResearchStatus, number>;

const boneRows = BONE_DATABASE.records.map(bone => {
  const fields = fieldsFor(bone);
  const counts = Object.fromEntries(statuses.map(status => [status, 0])) as Record<ResearchStatus, number>;
  fields.forEach(field => {
    counts[field.status] += 1;
    fieldStatusTotals[field.status] += 1;
  });
  const landmarks = bone.details.importantLandmarks.value ?? [];
  return {
    boneId: bone.id,
    name: bone.englishName,
    division: bone.division,
    region: bone.region,
    side: bone.side,
    verifiedFields: counts.verified,
    pendingFields: counts["not-yet-researched"],
    variableFields: counts.variable,
    notApplicableFields: counts["not-applicable"],
    sourceConflictFields: counts["source-conflict"],
    landmarkEntries: landmarks.length,
    allFieldsVerified: counts.verified === fields.length,
    hasPendingFields: counts["not-yet-researched"] > 0,
    mappingStatus: bone.modelMapping.status,
  };
});

const allFields = BONE_DATABASE.records.length * STAGE_5_FIELD_LABELS.length;
const landmarkEntries = boneRows.reduce((sum, row) => sum + row.landmarkEntries, 0);

export const STAGE_5_COMPLETION_REPORT = {
  stage: "5.1",
  title: "206-Bone Scientific Anatomy Completion Audit",
  generatedFrom: "BONE_DATABASE at build time",
  totalBones: BONE_DATABASE.records.length,
  axialBones: BONE_DATABASE.records.filter(bone => bone.division === "axial").length,
  appendicularBones: BONE_DATABASE.records.filter(bone => bone.division === "appendicular").length,
  expectedResearchFields: allFields,
  fieldStatusTotals,
  fullyVerifiedBones: boneRows.filter(row => row.allFieldsVerified).length,
  bonesWithPendingFields: boneRows.filter(row => row.hasPendingFields).length,
  bonesRequiringReview: boneRows.filter(row => !row.allFieldsVerified).length,
  documentedLandmarkEntries: landmarkEntries,
  mappedBones: BONE_DATABASE.records.filter(bone => bone.modelMapping.status === "mapped-and-verified").length,
  candidateMappedBones: BONE_DATABASE.records.filter(bone => bone.modelMapping.status === "candidate-unverified").length,
  unmappedBones: BONE_DATABASE.records.filter(bone => bone.modelMapping.status === "unmapped").length,
  mappedLandmarkCoordinates: 0,
  independentFieldSignoffCount: 0,
  boneRows,
  limitations: [
    "A landmark entry is a documented text record, not proof that every anatomical landmark has been enumerated.",
    "The current schema does not yet store per-landmark 3D coordinates or mesh identifiers.",
    "The 3D viewer search action is name-based; exact bone-to-mesh identity has not been verified.",
    "Verified status reflects existing source-linked curation and is not independent expert signoff.",
  ],
} as const;
