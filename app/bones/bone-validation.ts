import { BONE_DATABASE, SKULL_STAGE_1_REPORT } from "./bone-database";
import type { BoneRecord } from "./types";

export interface BoneValidationReport {
  valid: boolean;
  total: number;
  axial: number;
  appendicular: number;
  pairedRecords: number;
  bilateralPairGroups: number;
  unpairedRecords: number;
  errors: string[];
  warnings: string[];
  skullStageOneResearchedRecords: number;
  skullStageOnePendingFields: number;
}

const EXPECTED = { total: 206, axial: 80, appendicular: 126, pairedRecords: 172, pairGroups: 86, unpaired: 34 };

export function validateBoneRecords(records: readonly BoneRecord[] = BONE_DATABASE.records): BoneValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const ids = new Set<string>();
  const pairGroups = new Map<string, BoneRecord[]>();

  for (const bone of records) {
    if (!bone.id.trim()) errors.push("Bone record has an empty ID.");
    if (ids.has(bone.id)) errors.push("Duplicate bone ID: " + bone.id);
    ids.add(bone.id);
    for (const [field, value] of Object.entries({
      englishName: bone.englishName, hindiName: bone.hindiName, latinName: bone.latinName,
      category: bone.category, region: bone.region,
    })) if (!value || !value.trim()) errors.push(bone.id + " is missing " + field + ".");

    if (bone.side === "unpaired" && bone.pairGroup) errors.push(bone.id + " is unpaired but has pairGroup " + bone.pairGroup + ".");
    if (bone.side !== "unpaired" && !bone.pairGroup) errors.push(bone.id + " has laterality but no pairGroup.");
    if (bone.pairGroup) {
      const group = pairGroups.get(bone.pairGroup) ?? [];
      group.push(bone);
      pairGroups.set(bone.pairGroup, group);
    }
    if (/tooth|teeth|gingiva|cartilage|ligament/i.test(bone.englishName)) {
      errors.push("Non-bone structure incorrectly included: " + bone.englishName);
    }
    if (!bone.sourceIds.length) errors.push(bone.id + " has no source references.");
    if (bone.modelMapping.status !== "not-mapped-in-this-phase") errors.push(bone.id + " has an unexpected model-mapping state.");
  }

  for (const [groupId, group] of pairGroups) {
    if (group.length !== 2) errors.push("Pair group " + groupId + " contains " + group.length + " records; expected 2.");
    else if (new Set(group.map((bone) => bone.side)).size !== 2 || !group.some((bone) => bone.side === "left") || !group.some((bone) => bone.side === "right")) {
      errors.push("Pair group " + groupId + " must contain exactly one left and one right record.");
    }
  }

  const axial = records.filter((bone) => bone.division === "axial").length;
  const appendicular = records.filter((bone) => bone.division === "appendicular").length;
  const unpairedRecords = records.filter((bone) => bone.side === "unpaired").length;
  const pairedRecords = records.length - unpairedRecords;

  if (records.length !== EXPECTED.total) errors.push("Total records: " + records.length + "; expected " + EXPECTED.total + ".");
  if (axial !== EXPECTED.axial) errors.push("Axial records: " + axial + "; expected " + EXPECTED.axial + ".");
  if (appendicular !== EXPECTED.appendicular) errors.push("Appendicular records: " + appendicular + "; expected " + EXPECTED.appendicular + ".");
  if (pairedRecords !== EXPECTED.pairedRecords) errors.push("Paired records: " + pairedRecords + "; expected " + EXPECTED.pairedRecords + ".");
  if (pairGroups.size !== EXPECTED.pairGroups) errors.push("Bilateral pair groups: " + pairGroups.size + "; expected " + EXPECTED.pairGroups + ".");
  if (unpairedRecords !== EXPECTED.unpaired) errors.push("Unpaired records: " + unpairedRecords + "; expected " + EXPECTED.unpaired + ".");
  if (SKULL_STAGE_1_REPORT.researchedRecords !== 22) errors.push("Stage 1 must cover 22 cranial and facial records; found " + SKULL_STAGE_1_REPORT.researchedRecords + ".");

  const pendingDetailCount = records.filter((bone) =>
    bone.details.positionAndOrientation.status === "not-yet-researched" ||
    bone.details.attachments.muscleAttachments.status === "not-yet-researched" ||
    bone.details.clinical.physiotherapyRelevance.status === "not-yet-researched"
  ).length;
  if (pendingDetailCount) warnings.push("Detailed anatomy is not yet curated for " + pendingDetailCount + " records. Inventory validation does not imply full anatomical-content completion.");

  return {
    valid: errors.length === 0,
    total: records.length,
    axial,
    appendicular,
    pairedRecords,
    bilateralPairGroups: pairGroups.size,
    unpairedRecords,
    skullStageOneResearchedRecords: SKULL_STAGE_1_REPORT.researchedRecords,
    skullStageOnePendingFields: SKULL_STAGE_1_REPORT.pendingFields,
    errors,
    warnings,
  };
}

export function assertValidBoneDatabase(): BoneValidationReport {
  const report = validateBoneRecords();
  if (!report.valid) throw new Error("Bone database validation failed:\n" + report.errors.join("\n"));
  return report;
}

export const BONE_VALIDATION = validateBoneRecords();
