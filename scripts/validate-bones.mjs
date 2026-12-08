import assert from "node:assert/strict";
import { BONE_DATABASE, SKULL_STAGE_1_REPORT, STAGE_2_REPORT, STAGE_3A_REPORT, STAGE_3B_REPORT } from "../app/bones/bone-database.ts";

const bones = BONE_DATABASE.records;
const axial = bones.filter((bone) => bone.division === "axial");
const appendicular = bones.filter((bone) => bone.division === "appendicular");
const unpaired = bones.filter((bone) => bone.side === "unpaired");
const paired = bones.filter((bone) => bone.side !== "unpaired");
const groups = new Map();

for (const bone of bones) {
  assert.ok(bone.id.trim(), "Every bone must have a stable ID");
  assert.ok(bone.englishName && bone.hindiName && bone.latinName, bone.id + " must have English, Hindi and Latin names");
  assert.ok(bone.sourceIds.length, bone.id + " must cite at least one source");
  assert.ok(!/tooth|teeth|gingiva|cartilage|ligament/i.test(bone.englishName), bone.englishName + " is not a bone record");
  assert.equal(bone.modelMapping.status, "not-mapped-in-this-phase");
  if (bone.pairGroup) groups.set(bone.pairGroup, [...(groups.get(bone.pairGroup) ?? []), bone]);
}
assert.equal(new Set(bones.map((bone) => bone.id)).size, bones.length, "Bone IDs must be unique");
assert.equal(bones.length, 206, "Adult bone inventory must contain 206 records");
assert.equal(axial.length, 80, "Axial skeleton must contain 80 bones");
assert.equal(appendicular.length, 126, "Appendicular skeleton must contain 126 bones");
assert.equal(paired.length, 172, "Paired bones must contribute 172 individual records");
assert.equal(groups.size, 86, "There must be 86 bilateral pair groups");
assert.equal(unpaired.length, 34, "There must be 34 unpaired records");
assert.equal(SKULL_STAGE_1_REPORT.researchedRecords, 22, "Stage 1 must research all 22 cranial and facial bone records");
const stage2 = bones.filter((bone) => bone.id.startsWith("ax-ossicle-") || bone.id === "ax-hyoid" || /^ax-vertebra-[ctl][0-9]+$/.test(bone.id) || bone.id === "ax-sacrum" || bone.id === "ax-coccyx");
assert.equal(STAGE_2_REPORT.researchedRecords, 33, "Stage 2 must research exactly 33 individual records");
assert.equal(STAGE_2_REPORT.fieldCount, 495, "Stage 2 must audit 15 research fields for each of 33 records");
assert.equal(STAGE_2_REPORT.verifiedFields + STAGE_2_REPORT.notApplicableFields + STAGE_2_REPORT.variableFields + STAGE_2_REPORT.pendingFields + STAGE_2_REPORT.sourceConflictFields, 495, "Every Stage 2 field must have exactly one research status");
assert.equal(stage2.length, 33, "Stage 2 inventory must contain exactly 33 records");
assert.equal(stage2.filter((bone) => bone.id.startsWith("ax-ossicle-")).length, 6, "Six auditory ossicle records required");
assert.equal(stage2.filter((bone) => /^ax-vertebra-[ctl][0-9]+$/.test(bone.id)).length, 24, "Twenty-four presacral vertebrae required");
assert.equal(stage2.filter((bone) => bone.id === "ax-sacrum" || bone.id === "ax-coccyx").length, 2, "Sacrum and coccyx count as two adult bones");
assert.equal(stage2.filter((bone) => bone.id === "ax-hyoid").length, 1, "One hyoid record required");
assert.equal(stage2.filter((bone) => bone.id.startsWith("ax-ossicle-") && bone.side === "left").length, 3, "Three left ossicles required");
assert.equal(stage2.filter((bone) => bone.id.startsWith("ax-ossicle-") && bone.side === "right").length, 3, "Three right ossicles required");\n\nconst stage3a = bones.filter((bone) => bone.id === "ax-sternum" || /^ax-rib-(?:[1-9]|1[0-2])-(?:L|R)$/.test(bone.id));\nassert.equal(stage3a.length, 25, "Stage 3A must cover one sternum and 24 individual ribs");\nassert.equal(STAGE_3A_REPORT.researchedRecords, 25, "Stage 3A must research all 25 thoracic cage records");\nassert.equal(STAGE_3A_REPORT.fieldCount, 375, "Stage 3A must audit 15 research fields for each of 25 records");\nassert.equal(STAGE_3A_REPORT.verifiedFields + STAGE_3A_REPORT.notApplicableFields + STAGE_3A_REPORT.variableFields + STAGE_3A_REPORT.pendingFields + STAGE_3A_REPORT.sourceConflictFields, 375, "Every Stage 3A field must have exactly one research status");\n\nconst stage3b = bones.filter((bone) => /^ap-(?:clavicle|scapula|humerus|radius|ulna)(?:-|$)/.test(bone.id) || /^ap-carpal-/.test(bone.id) || /^ap-metacarpal-/.test(bone.id) || /^ap-hand-digit-/.test(bone.id));\nassert.equal(stage3b.length, 64, "Stage 3B must cover 64 pectoral girdle, upper limb and hand records");\nassert.equal(STAGE_3B_REPORT.researchedRecords, 64, "Stage 3B must research all 64 upper limb and hand records");\nassert.equal(STAGE_3B_REPORT.fieldCount, 960, "Stage 3B must audit 15 fields for each of 64 records");\nassert.equal(STAGE_3B_REPORT.verifiedFields + STAGE_3B_REPORT.notApplicableFields + STAGE_3B_REPORT.variableFields + STAGE_3B_REPORT.pendingFields + STAGE_3B_REPORT.sourceConflictFields, 960, "Every Stage 3B field must have exactly one research status");

const cranialStageRecords = bones.filter((bone) => /^ax-cran-/.test(bone.id));
const facialStageRecords = bones.filter((bone) => /^ax-face-/.test(bone.id));
assert.equal(cranialStageRecords.length, 8, "Stage 1 must contain 8 individual cranial bone records");
assert.equal(facialStageRecords.length, 14, "Stage 1 must contain 14 individual facial bone records");
assert.equal(cranialStageRecords.filter((bone) => bone.side !== "unpaired").length, 4, "Cranial laterality must include two bilateral pairs");
assert.equal(facialStageRecords.filter((bone) => bone.side !== "unpaired").length, 12, "Facial laterality must include six bilateral pairs");

const sourceIds = new Set(BONE_DATABASE.sources.map((source) => source.id));
for (const source of BONE_DATABASE.sources) {
  assert.ok(source.title.trim(), source.id + " must have a title");
  assert.ok(source.publisher.trim(), source.id + " must have a publisher");
  assert.ok(source.url.startsWith("https://"), source.id + " must have an HTTPS URL");
}
for (const bone of bones) {
  for (const sourceId of bone.sourceIds) {
    assert.ok(sourceIds.has(sourceId), bone.id + " references missing source ID " + sourceId);
  }
  const fields = [
    bone.details.positionAndOrientation, bone.details.surfacesAndBorders,
    bone.details.processesFossaeForaminaAndCondyles, bone.details.importantLandmarks,
    bone.details.attachments.muscleAttachments, bone.details.attachments.ligamentAttachments,
    bone.details.attachments.articulations, bone.details.attachments.jointNames,
    bone.details.bloodSupply, bone.details.nerveRelationships, bone.details.biomechanicalFunctions,
    bone.details.clinical.clinicalAnatomy, bone.details.clinical.commonFracturesAndInjuries,
    bone.details.clinical.surgicalAnatomy, bone.details.clinical.physiotherapyRelevance,
  ];
  for (const field of fields) {
    assert.ok(["verified", "not-yet-researched", "not-applicable", "variable", "source-conflict"].includes(field.status), bone.id + " has invalid research status");
    if (field.status === "verified") {
      assert.ok(field.sourceIds?.length, bone.id + " has a verified field without source IDs");
      for (const sourceId of field.sourceIds) {
        assert.ok(sourceIds.has(sourceId), bone.id + " field references missing source ID " + sourceId);
      }
    }
  }
  for (const landmark of bone.details.importantLandmarks.value ?? []) {
    for (const sourceId of landmark.sourceIds) {
      assert.ok(sourceIds.has(sourceId), bone.id + " landmark references missing source ID " + sourceId);
    }
  }
}

for (const [id, pair] of groups) {
  assert.equal(pair.length, 2, id + " must have exactly two records");
  assert.deepEqual(new Set(pair.map((bone) => bone.side)), new Set(["left", "right"]), id + " must have one left and one right record");
}

const report = {
  valid: true,
  total: bones.length,
  axial: axial.length,
  appendicular: appendicular.length,
  pairedRecords: paired.length,
  bilateralPairGroups: groups.size,
  unpairedRecords: unpaired.length,
  skullStageOneResearchedRecords: SKULL_STAGE_1_REPORT.researchedRecords,
  skullStageOnePendingFields: SKULL_STAGE_1_REPORT.pendingFields,
  stageTwoResearchedRecords: STAGE_2_REPORT.researchedRecords,
  stageTwoFieldsAudited: STAGE_2_REPORT.fieldCount,
  stageTwoVerifiedFields: STAGE_2_REPORT.verifiedFields,
  stageTwoNotApplicableFields: STAGE_2_REPORT.notApplicableFields,
  stageTwoVariableFields: STAGE_2_REPORT.variableFields,
  stageTwoPendingFields: STAGE_2_REPORT.pendingFields,
  stageTwoSourceConflictFields: STAGE_2_REPORT.sourceConflictFields,\n  stageThreeAResearchedRecords: STAGE_3A_REPORT.researchedRecords,\n  stageThreeAFieldsAudited: STAGE_3A_REPORT.fieldCount,\n  stageThreeBResearchedRecords: STAGE_3B_REPORT.researchedRecords,\n  stageThreeBFieldsAudited: STAGE_3B_REPORT.fieldCount,\n  allBonesFieldsAudited: allFields.length,\n  allBonesVerifiedFields: allFields.filter(f=>f.status==="verified").length,\n  allBonesVariableFields: allFields.filter(f=>f.status==="variable").length,\n  allBonesNotApplicableFields: allFields.filter(f=>f.status==="not-applicable").length,\n  allBonesPendingFields: allFields.filter(f=>f.status==="not-yet-researched").length,\n  allBonesSourceConflictFields: allFields.filter(f=>f.status==="source-conflict").length,
  detailedAnatomyPending: bones.filter((bone) =>
    bone.details.positionAndOrientation.status === "not-yet-researched" ||
    bone.details.attachments.muscleAttachments.status === "not-yet-researched" ||
    bone.details.clinical.physiotherapyRelevance.status === "not-yet-researched"
  ).length,
};
console.log("Bone inventory validation passed:");
console.log(JSON.stringify(report, null, 2));
