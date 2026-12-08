import assert from "node:assert/strict";
import fs from "node:fs";
import { STAGE_5_COMPLETION_REPORT } from "../app/bones/stage-5-completion-report.ts";
import { STAGE_5_3_LANDMARK_RESEARCH_REPORT } from "../app/bones/stage-5-3-landmark-research-report.ts";
import { BONE_DATABASE, SKULL_STAGE_1_REPORT, STAGE_2_REPORT, STAGE_3A_REPORT, STAGE_3B_REPORT, STAGE_3CD_REPORT, STAGE_4B1_SKULL_AUDIT, STAGE_4B2_AXIAL_AUDIT, STAGE_4B3_UPPER_LIMB_AUDIT, STAGE_4B4_LOWER_LIMB_AUDIT, STAGE_4B_AUDIT_REPORT } from "../app/bones/bone-database.ts";

const bones = BONE_DATABASE.records;
assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.expectedBoneRecords, 22, "Stage 5.3 must define all 22 individual skull and facial records");
assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.inspectedBoneRecords, 22, "Stage 5.3 inventory must resolve all 22 skull and facial records");

assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.bonesWithNoLandmarkEntries, 0, "Every skull and facial bone record must have a landmark inventory");
assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarksWithoutStableId, 0, "Every curated skull landmark must have a stable ID");
assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarksWithoutDescription, 0, "Every curated skull landmark must have an anatomical description");
assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.structuredLandmarkEntries, STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarkEntries, "Every skull landmark entry must carry structured metadata");
assert.equal(Object.values(STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarkVerificationStatusCounts).reduce((sum, count) => sum + count, 0), STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarkEntries, "Every skull landmark must have exactly one verification status");
assert.equal(Object.values(STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarkMappingStatusCounts).reduce((sum, count) => sum + count, 0), STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarkEntries, "Every skull landmark must have exactly one 3D mapping status");

assert.deepEqual(STAGE_5_3_LANDMARK_RESEARCH_REPORT.missingBoneIds, [], "Stage 5.3 must not silently omit an expected skull record");
assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarksWithValidRegisteredSources, STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarkEntries, "Every inventoried skull landmark must reference registered source IDs");
assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.mappedBoneRecords, 0, "Stage 5.3 must not claim unverified skull mesh mappings");
assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.candidateBoneMeshMappings, 22, "Every skull record has a named BodyParts3D candidate to validate");
assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.unmappedBoneRecords, 0, "No skull record should be marked unmapped when an exact named atlas part exists");

assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarksMissingRequiredMetadata, 0, "Every curated skull landmark must have stable ID, name, description, category, surface/region, exact location, orientation, verification and mapping status");
assert.deepEqual(STAGE_5_3_LANDMARK_RESEARCH_REPORT.duplicateLandmarkIds, [], "Skull landmark IDs must be unique within each bone");
assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarksWithValidRegisteredSources, STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarkEntries, "Every skull landmark must cite registered source IDs");
assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.mappedLandmarkRecords, 0, "No skull landmark may claim a verified 3D mapping in this phase");
assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.candidateLandmarkMappings, 0, "No unsupported candidate mesh match may be asserted");
assert.equal(STAGE_5_3_LANDMARK_RESEARCH_REPORT.unmappedLandmarkRecords, STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarkEntries, "All unverified skull landmark mappings must remain explicitly unmapped");
const skullIds = new Set(STAGE_5_3_LANDMARK_RESEARCH_REPORT.boneRows.map(row => row.boneId));
const skullLandmarkIds = [];
for (const bone of bones.filter(b => skullIds.has(b.id))) {
  for (const landmark of bone.details.importantLandmarks.value ?? []) {
    assert.ok(landmark.id?.startsWith(bone.id + ".landmark."), bone.id + " landmark ID must retain its exact bone/laterality identity");
    assert.ok(landmark.name.trim(), bone.id + " landmark must have a name");
    assert.ok(landmark.description?.trim(), bone.id + " landmark must have an anatomical description");
    assert.ok(landmark.sourceIds.length > 0 && landmark.sourceIds.every(id => BONE_DATABASE.sources.some(source => source.id === id)), bone.id + " landmark must cite registered sources");
    assert.ok(["verified", "variable", "not-applicable", "not-yet-researched", "source-conflict"].includes(landmark.verificationStatus), bone.id + " landmark has invalid verification status");
    assert.ok(["mapped-and-verified", "candidate-unverified", "unmapped"].includes(landmark.mappingStatus), bone.id + " landmark has invalid 3D mapping status");
    if (landmark.mappingStatus === "mapped-and-verified") assert.ok(bone.modelMapping.meshIds.length > 0, bone.id + " cannot claim mapped landmark without confirmed bone mesh identity");
    skullLandmarkIds.push(landmark.id);
  }
}
assert.equal(new Set(skullLandmarkIds).size, skullLandmarkIds.length, "Landmark IDs must be globally unique across the 22 skull records");


assert.equal(STAGE_5_COMPLETION_REPORT.totalBones, 206, "Stage 5 report must include all 206 bones");
assert.equal(STAGE_5_COMPLETION_REPORT.axialBones, 80, "Stage 5 report must include 80 axial bones");
assert.equal(STAGE_5_COMPLETION_REPORT.appendicularBones, 126, "Stage 5 report must include 126 appendicular bones");
assert.equal(STAGE_5_COMPLETION_REPORT.expectedResearchFields, 3090, "Stage 5 report must account for 15 fields per bone");
assert.equal(STAGE_5_COMPLETION_REPORT.boneRows.length, 206, "Stage 5 must provide a bone-by-bone completion row");
assert.equal(Object.values(STAGE_5_COMPLETION_REPORT.fieldStatusTotals).reduce((sum, count) => sum + count, 0), 3090, "Stage 5 field statuses must account for every research field");
assert.equal(STAGE_5_COMPLETION_REPORT.mappedBones, 0, "No bone may be claimed as geometrically verified mesh-mapped");
assert.equal(STAGE_5_COMPLETION_REPORT.candidateMappedBones, 22, "Only the 22 skull bones have exact-name candidate mesh references at this phase");
assert.equal(STAGE_5_COMPLETION_REPORT.unmappedBones, 184, "The remaining 184 bones must stay unmapped until candidates are researched");
assert.equal(STAGE_5_COMPLETION_REPORT.mappedLandmarkCoordinates, 0, "No landmark coordinates may be claimed without verified mapping");
assert.equal(STAGE_5_COMPLETION_REPORT.independentFieldSignoffCount, 0, "Independent sign-off count must remain zero until recorded");

const axial = bones.filter((bone) => bone.division === "axial");
const appendicular = bones.filter((bone) => bone.division === "appendicular");
const unpaired = bones.filter((bone) => bone.side === "unpaired");
const paired = bones.filter((bone) => bone.side !== "unpaired");
const groups = new Map();
const sourceIds = new Set(BONE_DATABASE.sources.map((source) => source.id));

const atlas = JSON.parse(fs.readFileSync(new URL("../public/models/atlas.json", import.meta.url), "utf8"));
assert.equal(atlas.version, "BodyParts3D 4.0", "Bone mesh candidates must be checked against the declared BodyParts3D version");
const atlasPartsById = new Map(atlas.parts.map(part => [part.id, part]));
const candidateBones = bones.filter(bone => bone.modelMapping.status === "candidate-unverified");
assert.equal(candidateBones.length, 22, "Exactly the 22 skull and facial bones should have name-matched candidate meshes in Stage 5.3");
assert.equal(bones.filter(bone => bone.modelMapping.status === "mapped-and-verified").length, 0, "No mesh geometry has been independently verified yet");
for (const bone of candidateBones) {
  assert.equal(bone.modelMapping.sourceVersion, atlas.version, bone.id + " candidate must cite the exact model version");
  assert.equal(bone.modelMapping.meshIds.length, 1, bone.id + " candidate must have one exact source mesh ID");
  assert.equal(bone.modelMapping.fmaConceptIds.length, 1, bone.id + " candidate must have one source FMA concept ID");
  const part = atlasPartsById.get(bone.modelMapping.meshIds[0]);
  assert.ok(part, bone.id + " references a mesh ID absent from atlas.json");
  assert.equal(part.conceptId, bone.modelMapping.fmaConceptIds[0], bone.id + " FMA ID must match the atlas mesh record");
  assert.equal(part.name, bone.modelMapping.sourcePartNames?.[0], bone.id + " source part name must match atlas.json exactly");
  assert.equal(part.system, bone.modelMapping.sourceSystems?.[0], bone.id + " source system must match atlas.json");
  const normalizedBoneName = bone.englishName.toLowerCase().replace(/^left |^right /, "").replace(/ bone$/, "");
  const normalizedPartName = part.name.toLowerCase().replace(/^left |^right /, "").replace(/ bone$/, "");
  assert.equal(normalizedPartName, normalizedBoneName, bone.id + " mesh name must match bone name after only laterality and generic 'bone' normalization");
  assert.ok(bone.sourceIds.includes("bodyparts3d-4-0-atlas"), bone.id + " must register the mesh dataset source");
}


for (const bone of bones) {
  assert.ok(bone.id.trim(), "Every bone must have a stable ID");
  assert.ok(bone.englishName && bone.hindiName && bone.latinName, bone.id + " must have English, Hindi and Latin names");
  assert.ok(bone.sourceIds.length, bone.id + " must cite at least one source");
  assert.ok(!/tooth|teeth|gingiva|cartilage|ligament/i.test(bone.englishName), bone.englishName + " is not a bone record");
  assert.ok(["mapped-and-verified", "candidate-unverified", "unmapped"].includes(bone.modelMapping.status));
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
assert.equal(stage2.filter((bone) => bone.id.startsWith("ax-ossicle-") && bone.side === "right").length, 3, "Three right ossicles required");

const stage3a = bones.filter((bone) => bone.id === "ax-sternum" || /^ax-rib-(?:[1-9]|1[0-2])-(?:L|R)$/.test(bone.id));
assert.equal(stage3a.length, 25, "Stage 3A must cover one sternum and 24 individual ribs");
assert.equal(STAGE_3A_REPORT.researchedRecords, 25, "Stage 3A must research all 25 thoracic cage records");
assert.equal(STAGE_3A_REPORT.fieldCount, 375, "Stage 3A must audit 15 research fields for each of 25 records");
assert.equal(STAGE_3A_REPORT.verifiedFields + STAGE_3A_REPORT.notApplicableFields + STAGE_3A_REPORT.variableFields + STAGE_3A_REPORT.pendingFields + STAGE_3A_REPORT.sourceConflictFields, 375, "Every Stage 3A field must have exactly one research status");

const stage3b = bones.filter((bone) => /^ap-(?:clavicle|scapula|humerus|radius|ulna)(?:-|$)/.test(bone.id) || /^ap-carpal-/.test(bone.id) || /^ap-metacarpal-/.test(bone.id) || /^ap-hand-digit-/.test(bone.id));
assert.equal(stage3b.length, 64, "Stage 3B must cover 64 pectoral girdle, upper limb and hand records");
assert.equal(STAGE_3B_REPORT.researchedRecords, 64, "Stage 3B must research all 64 upper limb and hand records");
assert.equal(STAGE_3B_REPORT.fieldCount, 960, "Stage 3B must audit 15 fields for each of 64 records");
assert.equal(STAGE_3B_REPORT.verifiedFields + STAGE_3B_REPORT.notApplicableFields + STAGE_3B_REPORT.variableFields + STAGE_3B_REPORT.pendingFields + STAGE_3B_REPORT.sourceConflictFields, 960, "Every Stage 3B field must have exactly one research status");

const stage3cd = bones.filter((bone) => bone.id.startsWith("ap-hip-bone-") || bone.id.startsWith("ap-femur-") || bone.id.startsWith("ap-patella-") || bone.id.startsWith("ap-tibia-") || bone.id.startsWith("ap-fibula-") || bone.id.startsWith("ap-tarsal-") || bone.id.startsWith("ap-metatarsal-") || bone.id.startsWith("ap-foot-digit-"));
assert.equal(stage3cd.length, 62, "Stages 3C/3D must cover two hip bones and 60 lower-limb records");
assert.equal(STAGE_3CD_REPORT.researchedRecords, 62, "Stages 3C/3D must research all 62 pelvic and lower-limb records");
assert.equal(STAGE_3CD_REPORT.fieldCount, 930, "Stages 3C/3D must audit 15 fields for each of 62 records");
assert.equal(STAGE_3CD_REPORT.verifiedFields + STAGE_3CD_REPORT.notApplicableFields + STAGE_3CD_REPORT.variableFields + STAGE_3CD_REPORT.pendingFields + STAGE_3CD_REPORT.sourceConflictFields, 930, "Every Stage 3C/3D field must have exactly one research status");

const cranialStageRecords = bones.filter((bone) => /^ax-cran-/.test(bone.id));
const facialStageRecords = bones.filter((bone) => /^ax-face-/.test(bone.id));
assert.equal(cranialStageRecords.length, 8, "Stage 1 must contain 8 individual cranial bone records");
assert.equal(facialStageRecords.length, 14, "Stage 1 must contain 14 individual facial bone records");
assert.equal(cranialStageRecords.filter((bone) => bone.side !== "unpaired").length, 4, "Cranial laterality must include two bilateral pairs");
assert.equal(facialStageRecords.filter((bone) => bone.side !== "unpaired").length, 12, "Facial laterality must include six bilateral pairs");

assert.equal(STAGE_4B1_SKULL_AUDIT.inspectedBoneCount, 22, "Stage 4B.1 must inspect 22 skull and facial bone records");
assert.equal(STAGE_4B1_SKULL_AUDIT.inspectedBoneIds.length, 22, "Stage 4B.1 audit ledger must enumerate all 22 skull and facial records");
for (const boneId of STAGE_4B1_SKULL_AUDIT.inspectedBoneIds) {
  assert.ok(bones.some((bone) => bone.id === boneId), "Stage 4B.1 references missing bone " + boneId);
}
for (const finding of STAGE_4B1_SKULL_AUDIT.findings) {
  assert.ok(bones.some((bone) => bone.id === finding.boneId), "Stage 4B.1 finding references missing bone " + finding.boneId);
  for (const affectedBoneId of finding.affectedBoneIds ?? [finding.boneId]) {
    assert.ok(bones.some((bone) => bone.id === affectedBoneId), "Stage 4B.1 finding references missing affected bone " + affectedBoneId);
  }
  for (const sourceId of finding.supportingSourceIds) {
    assert.ok(sourceIds.has(sourceId), "Stage 4B.1 finding references missing source " + sourceId);
  }
}
assert.equal(STAGE_4B1_SKULL_AUDIT.summary.fullFieldByFieldSignoff, false, "Partial skull audit must not claim complete field-by-field signoff");

assert.equal(STAGE_4B2_AXIAL_AUDIT.inspectedBoneCount, 58, "Stage 4B.2 must enumerate the 58 axial records inspected");
assert.equal(STAGE_4B2_AXIAL_AUDIT.inspectedBoneIds.length, 58, "Stage 4B.2 audit ledger must enumerate all inspected axial records");
for (const boneId of STAGE_4B2_AXIAL_AUDIT.inspectedBoneIds) {
  assert.ok(bones.some((bone) => bone.id === boneId), "Stage 4B.2 references missing bone " + boneId);
}
for (const finding of STAGE_4B2_AXIAL_AUDIT.findings) {
  assert.ok(bones.some((bone) => bone.id === finding.boneId), "Stage 4B.2 finding references missing bone " + finding.boneId);
  for (const affectedBoneId of finding.affectedBoneIds ?? [finding.boneId]) {
    assert.ok(bones.some((bone) => bone.id === affectedBoneId), "Stage 4B.2 finding references missing affected bone " + affectedBoneId);
  }
  for (const sourceId of finding.supportingSourceIds) {
    assert.ok(sourceIds.has(sourceId), "Stage 4B.2 finding references missing source " + sourceId);
  }
}
assert.equal(STAGE_4B2_AXIAL_AUDIT.summary.fullFieldByFieldSignoff, false, "Partial axial audit must not claim complete field-by-field signoff");

assert.equal(STAGE_4B3_UPPER_LIMB_AUDIT.recordsInspected, 64, "Stage 4B.3 must inspect all 64 upper-limb and hand records at profile level");
assert.equal(STAGE_4B3_UPPER_LIMB_AUDIT.affectedBoneIds.length, 16, "Stage 4B.3 must enumerate both sides of all eight carpal bone types");
for (const boneId of STAGE_4B3_UPPER_LIMB_AUDIT.affectedBoneIds) {
  assert.ok(bones.some((bone) => bone.id === boneId), "Stage 4B.3 references missing carpal bone " + boneId);
}
for (const finding of STAGE_4B3_UPPER_LIMB_AUDIT.findings) {
  for (const affectedBoneId of finding.affectedBoneIds) {
    assert.ok(bones.some((bone) => bone.id === affectedBoneId), "Stage 4B.3 finding references missing affected bone " + affectedBoneId);
  }
  for (const sourceId of finding.supportingSourceIds) {
    assert.ok(sourceIds.has(sourceId), "Stage 4B.3 finding references missing source " + sourceId);
  }
}
assert.equal(STAGE_4B3_UPPER_LIMB_AUDIT.summary.fullFieldByFieldSignoff, false, "Targeted upper-limb audit must not claim complete field-by-field signoff");
for (const key of ["scaphoid", "triquetrum", "pisiform", "trapezium", "trapezoid", "capitate", "hamate"]) {
  for (const side of ["L", "R"]) {
    const bone = bones.find((item) => item.id === "ap-carpal-" + key + "-" + side);
    assert.ok(bone?.details.attachments.jointNames.value?.length, key + " must have bone-specific joint names");
    assert.equal(bone?.details.bloodSupply.status, "verified", key + " must have a bone-specific vascular description");
  }
}
for (const side of ["L", "R"]) {
  const lunate = bones.find((item) => item.id === "ap-carpal-lunate-" + side);
  assert.equal(lunate?.details.attachments.articulations.status, "variable", "Lunate hamate facet must remain variable");
  assert.equal(lunate?.details.bloodSupply.status, "variable", "Lunate intraosseous vascular pattern must remain variable");
}
assert.ok(bones.find((item) => item.id === "ap-carpal-pisiform-L")?.details.attachments.jointNames.value?.some((name) => name.includes("Pisotriquetral")), "Pisiform joint name must be pisotriquetral, not a generic CMC joint");

assert.equal(STAGE_4B4_LOWER_LIMB_AUDIT.recordsInspected, 62, "Stage 4B.4 must inspect all 62 pelvic/lower-limb records at profile level");
assert.equal(STAGE_4B4_LOWER_LIMB_AUDIT.affectedBoneIds.length, 24, "Stage 4B.4 must enumerate affected tarsal and metatarsal records");
for (const boneId of STAGE_4B4_LOWER_LIMB_AUDIT.affectedBoneIds) {
  assert.ok(bones.some((bone) => bone.id === boneId), "Stage 4B.4 references missing affected bone " + boneId);
}
for (const finding of STAGE_4B4_LOWER_LIMB_AUDIT.findings) {
  for (const affectedBoneId of finding.affectedBoneIds) {
    assert.ok(bones.some((bone) => bone.id === affectedBoneId), "Stage 4B.4 finding references missing affected bone " + affectedBoneId);
  }
  for (const sourceId of finding.supportingSourceIds) {
    assert.ok(sourceIds.has(sourceId), "Stage 4B.4 finding references missing source " + sourceId);
  }
}
assert.equal(STAGE_4B4_LOWER_LIMB_AUDIT.summary.affectedFieldInstances, 40, "Stage 4B.4 affected field-instance total must match its audit ledger");
assert.equal(STAGE_4B4_LOWER_LIMB_AUDIT.summary.fullFieldByFieldSignoff, false, "Targeted lower-limb audit must not claim complete field-by-field signoff");

assert.equal(STAGE_4B_AUDIT_REPORT.recordsInspected, 206, "Stage 4B aggregate must account for all 206 inspected bone records");
assert.equal(STAGE_4B_AUDIT_REPORT.expectedFieldCount, 3090, "Stage 4B aggregate must use 15 fields for each of 206 bones");
assert.equal(STAGE_4B_AUDIT_REPORT.findingCount, 23, "Stage 4B aggregate finding count must match all four audit ledgers");
assert.equal(STAGE_4B_AUDIT_REPORT.affectedBoneRecordCount, 58, "Stage 4B aggregate must count unique records with targeted findings");
assert.equal(STAGE_4B_AUDIT_REPORT.affectedFieldInstances, 93, "Stage 4B aggregate must count targeted affected field instances");
assert.equal(STAGE_4B_AUDIT_REPORT.fullFieldByFieldSignoff, false, "Stage 4B must not claim all 3,090 fields independently signed off");
assert.equal(STAGE_4B_AUDIT_REPORT.independentFieldSignoffCount, 0, "No field may be counted as independently signed off without an explicit complete audit record");
for (const key of ["calcaneus", "navicular", "cuboid", "medial-cuneiform", "intermediate-cuneiform", "lateral-cuneiform"]) {
  for (const side of ["L", "R"]) {
    const bone = bones.find((item) => item.id === "ap-tarsal-" + key + "-" + side);
    assert.equal(bone?.details.bloodSupply.status, "not-yet-researched", key + " bone-specific intraosseous blood supply must remain pending");
  }
}
for (const side of ["L", "R"]) {
  assert.equal(bones.find((item) => item.id === "ap-tarsal-talus-" + side)?.details.bloodSupply.status, "verified", "Talus-specific vascular supply must remain documented");
  assert.equal(bones.find((item) => item.id === "ap-tarsal-navicular-" + side)?.details.attachments.articulations.status, "variable", "Naviculocuboid facet must remain variable");
  assert.equal(bones.find((item) => item.id === "ap-tarsal-cuboid-" + side)?.details.attachments.articulations.status, "variable", "Cuboid navicular facet must remain variable");
  assert.equal(bones.find((item) => item.id === "ap-metatarsal-1-" + side)?.details.attachments.muscleAttachments.value?.some((item) => item.toLowerCase().includes("adductor hallucis")), false, "Adductor hallucis must not be assigned to first metatarsal");
  assert.equal(bones.find((item) => item.id === "ap-metatarsal-5-" + side)?.details.attachments.muscleAttachments.value?.some((item) => item.toLowerCase().includes("abductor digiti minimi")), false, "Abductor digiti minimi must not be assigned to fifth metatarsal");
  for (const n of [2, 3, 4]) {
    assert.equal(bones.find((item) => item.id === "ap-metatarsal-" + n + "-" + side)?.details.attachments.muscleAttachments.status, "variable", "Central metatarsal tibialis posterior slips must remain variable");
  }
}
assert.equal(bones.find((bone) => bone.id === "ax-vertebra-c1")?.details.attachments.ligamentAttachments.status, "verified", "C1 ligament attachments must be retained only where they attach to atlas");
assert.equal(bones.find((bone) => bone.id === "ax-vertebra-c2")?.details.attachments.ligamentAttachments.value?.some((item) => item.toLowerCase().includes("transverse ligament")), false, "Transverse ligament of atlas must not be assigned to C2");
assert.equal(bones.find((bone) => bone.id === "ax-vertebra-t6")?.details.importantLandmarks.value?.some((item) => item.name === "Carotid tubercle"), false, "Carotid tubercle must not be assigned to T6");
assert.ok(bones.find((bone) => bone.id === "ax-vertebra-c6")?.details.importantLandmarks.value?.some((item) => item.name === "Carotid tubercle"), "Carotid tubercle must be assigned to C6");
for (const id of ["ax-vertebra-l1", "ax-vertebra-l2", "ax-vertebra-l3"]) {
  assert.equal(bones.find((bone) => bone.id === id)?.details.attachments.ligamentAttachments.value?.some((item) => item.toLowerCase().includes("iliolumbar")), false, id + " must not receive a routine iliolumbar ligament attachment");
}
assert.equal(bones.find((bone) => bone.id === "ax-vertebra-l4")?.details.attachments.ligamentAttachments.status, "variable", "L4 iliolumbar attachment must retain variable status");
assert.equal(bones.find((bone) => bone.id === "ax-hyoid")?.details.attachments.ligamentAttachments.value?.some((item) => item.toLowerCase().includes("thyrohyoid membrane")), false, "Thyrohyoid membrane must not be classified as a named ligament");
assert.equal(bones.find((bone) => bone.id === "ax-face-lacrimal-L")?.details.nerveRelationships.status, "not-applicable", "Lacrimal duct must not be recorded as a nerve relationship");
assert.equal(bones.find((bone) => bone.id === "ax-face-lacrimal-R")?.details.nerveRelationships.status, "not-applicable", "Lacrimal duct must not be recorded as a nerve relationship on the right side");
assert.equal(bones.find((bone) => bone.id === "ax-face-zygomatic-L")?.details.bloodSupply.status, "not-yet-researched", "Animal zygomatic vascular findings must not be marked as verified human bone supply");
assert.equal(bones.find((bone) => bone.id === "ax-face-zygomatic-R")?.details.bloodSupply.status, "not-yet-researched", "Animal zygomatic vascular findings must not be marked as verified human bone supply on the right side");
assert.ok(bones.find((bone) => bone.id === "ax-cran-ethmoid")?.details.attachments.jointNames.value?.some((name) => name.startsWith("Frontoethmoidal")), "Ethmoid suture terminology must use frontoethmoidal");
assert.ok(bones.find((bone) => bone.id === "ax-cran-temporal-L")?.details.attachments.jointNames.value?.some((name) => name.includes("temporozygomatic")), "Temporal bone joint list must include temporozygomatic suture");
assert.ok(bones.find((bone) => bone.id === "ax-cran-temporal-L")?.details.attachments.jointNames.value?.some((name) => name.includes("sphenopetrosal synchondroses")), "Temporal bone joint list must classify sphenopetrosal relationship as a synchondrosis");
assert.ok(bones.find((bone) => bone.id === "ax-cran-sphenoid")?.details.attachments.jointNames.value?.some((name) => name.includes("sphenopetrosal synchondroses")), "Sphenoid joint list must classify sphenopetrosal relationship as a synchondrosis");
for (const sourceFinding of STAGE_4B1_SKULL_AUDIT.sourceMetadataFindings) {
  assert.ok(sourceIds.has(sourceFinding.sourceId), "Stage 4B.1 source metadata correction references missing source " + sourceFinding.sourceId);
}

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
    }
    for (const sourceId of field.sourceIds ?? []) {
      assert.ok(sourceIds.has(sourceId), bone.id + " field references missing source ID " + sourceId);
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

const allFieldsForBone = (bone) => [
  bone.details.positionAndOrientation, bone.details.surfacesAndBorders,
  bone.details.processesFossaeForaminaAndCondyles, bone.details.importantLandmarks,
  bone.details.attachments.muscleAttachments, bone.details.attachments.ligamentAttachments,
  bone.details.attachments.articulations, bone.details.attachments.jointNames,
  bone.details.bloodSupply, bone.details.nerveRelationships, bone.details.biomechanicalFunctions,
  bone.details.clinical.clinicalAnatomy, bone.details.clinical.commonFracturesAndInjuries,
  bone.details.clinical.surgicalAnatomy, bone.details.clinical.physiotherapyRelevance,
];
const allFields = bones.flatMap((bone) => [
  bone.details.positionAndOrientation, bone.details.surfacesAndBorders,
  bone.details.processesFossaeForaminaAndCondyles, bone.details.importantLandmarks,
  bone.details.attachments.muscleAttachments, bone.details.attachments.ligamentAttachments,
  bone.details.attachments.articulations, bone.details.attachments.jointNames,
  bone.details.bloodSupply, bone.details.nerveRelationships, bone.details.biomechanicalFunctions,
  bone.details.clinical.clinicalAnatomy, bone.details.clinical.commonFracturesAndInjuries,
  bone.details.clinical.surgicalAnatomy, bone.details.clinical.physiotherapyRelevance,
]);
const fieldsFor = (bone) => [
  bone.details.positionAndOrientation, bone.details.surfacesAndBorders,
  bone.details.processesFossaeForaminaAndCondyles, bone.details.importantLandmarks,
  bone.details.attachments.muscleAttachments, bone.details.attachments.ligamentAttachments,
  bone.details.attachments.articulations, bone.details.attachments.jointNames,
  bone.details.bloodSupply, bone.details.nerveRelationships, bone.details.biomechanicalFunctions,
  bone.details.clinical.clinicalAnatomy, bone.details.clinical.commonFracturesAndInjuries,
  bone.details.clinical.surgicalAnatomy, bone.details.clinical.physiotherapyRelevance,
];

let landmarkEntryCount = 0;
let structuredLandmarkCount = 0;
for (const bone of bones) {
  const landmarks = bone.details.importantLandmarks.value ?? [];
  const landmarkIds = landmarks.flatMap((landmark) => landmark.id ? [landmark.id] : []);
  assert.equal(new Set(landmarkIds).size, landmarkIds.length, bone.id + " must not contain duplicate stable landmark IDs");
  for (const landmark of landmarks) {
    landmarkEntryCount += 1;
    assert.ok(landmark.name?.trim(), bone.id + " contains a landmark without a name");
    assert.ok(Array.isArray(landmark.sourceIds), bone.id + " landmark " + landmark.name + " must declare sourceIds");
    if (landmark.exactLocation || landmark.anatomicalOrientation || landmark.relatedStructures?.length ||
        landmark.muscleAttachments?.length || landmark.ligamentAttachments?.length ||
        landmark.articulations?.length || landmark.clinicalSignificance) structuredLandmarkCount += 1;
  }
}
const fullyVerifiedBones = bones.filter((bone) => fieldsFor(bone).every((field) => field.status === "verified"));
const bonesWithPendingFields = bones.filter((bone) => fieldsFor(bone).some((field) => field.status === "not-yet-researched"));
const bonesRequiringManualReview = bones.filter((bone) => fieldsFor(bone).some((field) => field.status !== "verified"));
const fieldStatusTotals = Object.fromEntries(["verified", "variable", "not-applicable", "not-yet-researched", "source-conflict"].map((status) => [status, allFields.filter((field) => field.status === status).length]));
assert.equal(Object.values(fieldStatusTotals).reduce((sum, count) => sum + count, 0), bones.length * 15, "All 15 fields on every bone must have exactly one status");
assert.equal(new Set(BONE_DATABASE.sources.map((source) => source.id)).size, BONE_DATABASE.sources.length, "Source IDs must be unique");
const invalidSourceReferences = bones.reduce((count, bone) => {
  const fieldSources = allFieldsForBone(bone).flatMap((field) => field.sourceIds ?? []);
  const landmarkSources = (bone.details.importantLandmarks.value ?? []).flatMap((landmark) => landmark.sourceIds);
  const allReferences = [...bone.sourceIds, ...fieldSources, ...landmarkSources];
  return count + allReferences.filter((id) => !sourceIds.has(id)).length;
}, 0);
assert.equal(invalidSourceReferences, 0, "All bone-, field- and landmark-level source references must resolve");
for (const source of BONE_DATABASE.sources) {
  assert.ok(source.url.startsWith("https://"), source.id + " must use HTTPS");
  assert.ok(source.title.trim().length > 0, source.id + " must have a source title");
  assert.ok(source.publisher.trim().length > 0, source.id + " must have a publisher");
}
const report = {
  valid: true,
  total: bones.length,
  axial: axial.length,
  appendicular: appendicular.length,
  pairedRecords: paired.length,
  bilateralPairGroups: groups.size,
  unpairedRecords: unpaired.length,
  fullyResearchedBones: fullyVerifiedBones.length,
  bonesWithAtLeastOnePendingField: bonesWithPendingFields.length,
  bonesRequiringManualReview: bonesRequiringManualReview.length,
  fieldStatusTotals,
  invalidSourceReferences,
  landmarkEntryCount,
  structuredLandmarkCount,
  skullLandmarkEntries: STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarkEntries,
  skullLandmarksWithStructuredMetadata: STAGE_5_3_LANDMARK_RESEARCH_REPORT.structuredLandmarkEntries,
  skullLandmarkVerificationStatusCounts: STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarkVerificationStatusCounts,
  skullLandmarkMappingStatusCounts: STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarkMappingStatusCounts,
  skullLandmarksWithValidSources: STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarksWithValidRegisteredSources,
  skullLandmarksMissingMetadata: STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarksMissingRequiredMetadata,
  skullLandmarkDuplicateIds: STAGE_5_3_LANDMARK_RESEARCH_REPORT.duplicateLandmarkIds.length,
  skullLandmarksWithDirectMuscleAttachments: STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarksWithDirectMuscleAttachments,
  skullLandmarksWithDirectLigamentAttachments: STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarksWithDirectLigamentAttachments,
  skullLandmarksWithFascialAttachments: STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarksWithFascialAttachments,
  skullLandmarksWithDuralAttachments: STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarksWithDuralAttachments,
  skullLandmarksWithLatinNames: STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarksWithLatinNames,
  skullLandmarksWithArticulations: STAGE_5_3_LANDMARK_RESEARCH_REPORT.landmarksWithArticulations,
  skullModelAssetAudit: STAGE_5_3_LANDMARK_RESEARCH_REPORT.modelAssetAudit,
  skullMappingReadiness: STAGE_5_3_LANDMARK_RESEARCH_REPORT.mappingReadiness,
  skullBoneLandmarkMatrix: STAGE_5_3_LANDMARK_RESEARCH_REPORT.boneRows.map(row => ({
    boneId: row.boneId,
    name: row.name,
    side: row.side,
    landmarks: row.landmarkEntries,
    structured: row.structuredLandmarkEntries,
    sourceValid: row.sourceValidLandmarkEntries,
    candidateMesh: row.candidateMeshIds,
    fma: row.candidateFmaConceptIds,
  })),
  skullStageOneResearchedRecords: SKULL_STAGE_1_REPORT.researchedRecords,
  skullStageOnePendingFields: SKULL_STAGE_1_REPORT.pendingFields,
  stage4B1SkullRecordsInspected: STAGE_4B1_SKULL_AUDIT.summary.recordsInspected,
  stage4B1FieldsWithSpecificFindings: STAGE_4B1_SKULL_AUDIT.summary.fieldsWithSpecificFindings,
  stage4B1StatementsCorrected: STAGE_4B1_SKULL_AUDIT.summary.statementsCorrected,
  stage4B1ClaimsDowngradedToPending: STAGE_4B1_SKULL_AUDIT.summary.claimsDowngradedToPending,
  stage4B1SourceMetadataCorrections: STAGE_4B1_SKULL_AUDIT.summary.sourceMetadataCorrections,
  stage4B2AxialRecordsInspected: STAGE_4B2_AXIAL_AUDIT.summary.recordsInspected,
  stage4B2FieldsWithSpecificFindings: STAGE_4B2_AXIAL_AUDIT.summary.fieldsWithSpecificFindings,
  stage4B2StatementsCorrected: STAGE_4B2_AXIAL_AUDIT.summary.statementsCorrected,
  stage4B2ClaimsReclassifiedVariable: STAGE_4B2_AXIAL_AUDIT.summary.claimsReclassifiedVariable,
  stage4B2MisassignedAttachmentsRemoved: STAGE_4B2_AXIAL_AUDIT.summary.misassignedAttachmentsRemoved,
  stage4B3UpperLimbRecordsInspected: STAGE_4B3_UPPER_LIMB_AUDIT.summary.recordsInspected,
  stage4B3CarpalRecordsCorrected: STAGE_4B3_UPPER_LIMB_AUDIT.summary.affectedCarpalRecords,
  stage4B3FieldInstancesChanged: STAGE_4B3_UPPER_LIMB_AUDIT.summary.affectedFieldInstances,
  stage4B4LowerLimbRecordsInspected: STAGE_4B4_LOWER_LIMB_AUDIT.summary.recordsInspected,
  stage4B4FieldInstancesChanged: STAGE_4B4_LOWER_LIMB_AUDIT.summary.affectedFieldInstances,
  stage4B4ClaimsDowngradedPending: STAGE_4B4_LOWER_LIMB_AUDIT.summary.claimsDowngradedPending,
  stage4BAggregateRecordsInspected: STAGE_4B_AUDIT_REPORT.recordsInspected,
  stage4BAggregateFindings: STAGE_4B_AUDIT_REPORT.findingCount,
  stage4BAggregateAffectedRecords: STAGE_4B_AUDIT_REPORT.affectedBoneRecordCount,
  stage4BAggregateAffectedFieldInstances: STAGE_4B_AUDIT_REPORT.affectedFieldInstances,
  stageTwoResearchedRecords: STAGE_2_REPORT.researchedRecords,
  stageTwoFieldsAudited: STAGE_2_REPORT.fieldCount,
  stageTwoVerifiedFields: STAGE_2_REPORT.verifiedFields,
  stageTwoNotApplicableFields: STAGE_2_REPORT.notApplicableFields,
  stageTwoVariableFields: STAGE_2_REPORT.variableFields,
  stageTwoPendingFields: STAGE_2_REPORT.pendingFields,
  stageTwoSourceConflictFields: STAGE_2_REPORT.sourceConflictFields,
  stageThreeAResearchedRecords: STAGE_3A_REPORT.researchedRecords,
  stageThreeAFieldsAudited: STAGE_3A_REPORT.fieldCount,
  stageThreeBResearchedRecords: STAGE_3B_REPORT.researchedRecords,
  stageThreeBFieldsAudited: STAGE_3B_REPORT.fieldCount,
  stageThreeCDResearchedRecords: STAGE_3CD_REPORT.researchedRecords,
  stageThreeCDFieldsAudited: STAGE_3CD_REPORT.fieldCount,
  allBonesFieldsAudited: allFields.length,
  allBonesVerifiedFields: allFields.filter(f=>f.status==="verified").length,
  allBonesVariableFields: allFields.filter(f=>f.status==="variable").length,
  allBonesNotApplicableFields: allFields.filter(f=>f.status==="not-applicable").length,
  allBonesPendingFields: allFields.filter(f=>f.status==="not-yet-researched").length,
  allBonesSourceConflictFields: allFields.filter(f=>f.status==="source-conflict").length,
  detailedAnatomyPendingRecords: bones.filter((bone) => {
    const fields = [bone.details.positionAndOrientation,bone.details.surfacesAndBorders,bone.details.processesFossaeForaminaAndCondyles,bone.details.importantLandmarks,bone.details.attachments.muscleAttachments,bone.details.attachments.ligamentAttachments,bone.details.attachments.articulations,bone.details.attachments.jointNames,bone.details.bloodSupply,bone.details.nerveRelationships,bone.details.biomechanicalFunctions,bone.details.clinical.clinicalAnatomy,bone.details.clinical.commonFracturesAndInjuries,bone.details.clinical.surgicalAnatomy,bone.details.clinical.physiotherapyRelevance];
    return fields.some(f => f.status === "not-yet-researched");
  }).length,
  detailedAnatomyPendingFields: allFields.filter(f => f.status === "not-yet-researched").length,
};
console.log("Bone inventory validation passed:");
console.log(JSON.stringify(report, null, 2));
