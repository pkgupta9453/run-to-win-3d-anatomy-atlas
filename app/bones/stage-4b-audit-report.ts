// @ts-ignore Node.js native TypeScript stripping requires explicit .ts extensions at runtime.
import { STAGE_4B1_SKULL_AUDIT } from "./stage-4b1-skull-audit.ts";
// @ts-ignore Node.js native TypeScript stripping requires explicit .ts extensions at runtime.
import { STAGE_4B2_AXIAL_AUDIT } from "./stage-4b2-axial-audit.ts";
// @ts-ignore Node.js native TypeScript stripping requires explicit .ts extensions at runtime.
import { STAGE_4B3_UPPER_LIMB_AUDIT } from "./stage-4b3-upper-limb-audit.ts";
// @ts-ignore Node.js native TypeScript stripping requires explicit .ts extensions at runtime.
import { STAGE_4B4_LOWER_LIMB_AUDIT } from "./stage-4b4-lower-limb-audit.ts";

type FindingReference = { boneId: string; affectedBoneIds?: readonly string[] };

const batches = [
  STAGE_4B1_SKULL_AUDIT,
  STAGE_4B2_AXIAL_AUDIT,
  STAGE_4B3_UPPER_LIMB_AUDIT,
  STAGE_4B4_LOWER_LIMB_AUDIT,
] as const;

const findings: FindingReference[] = [
  ...STAGE_4B1_SKULL_AUDIT.findings,
  ...STAGE_4B2_AXIAL_AUDIT.findings,
  ...STAGE_4B3_UPPER_LIMB_AUDIT.findings,
  ...STAGE_4B4_LOWER_LIMB_AUDIT.findings,
];
const affectedBoneIds = new Set<string>();
for (const finding of findings) {
  for (const boneId of finding.affectedBoneIds ?? [finding.boneId]) affectedBoneIds.add(boneId);
}

export const STAGE_4B_AUDIT_REPORT = {
  scope: "Profile-level inspection of the complete 206-bone adult inventory with targeted evidence-based field corrections",
  expectedBoneCount: 206,
  expectedFieldCount: 3090,
  recordsInspected: batches.reduce((total, batch) => total + ("inspectedBoneCount" in batch ? batch.inspectedBoneCount : batch.recordsInspected), 0),
  findingCount: findings.length,
  affectedBoneRecordCount: affectedBoneIds.size,
  affectedFieldInstances: batches.reduce((total, batch) => total + batch.summary.affectedFieldInstances, 0),
  fullFieldByFieldSignoff: false,
  independentFieldSignoffCount: 0,
  batches: [
    {
      stage: "4B.1",
      label: "Skull and facial bones",
      recordsInspected: STAGE_4B1_SKULL_AUDIT.summary.recordsInspected,
      findingCount: STAGE_4B1_SKULL_AUDIT.findings.length,
      affectedFieldInstances: STAGE_4B1_SKULL_AUDIT.summary.affectedFieldInstances,
    },
    {
      stage: "4B.2",
      label: "Auditory ossicles, hyoid, vertebral column and thoracic cage",
      recordsInspected: STAGE_4B2_AXIAL_AUDIT.summary.recordsInspected,
      findingCount: STAGE_4B2_AXIAL_AUDIT.findings.length,
      affectedFieldInstances: STAGE_4B2_AXIAL_AUDIT.summary.affectedFieldInstances,
    },
    {
      stage: "4B.3",
      label: "Upper limb and hand",
      recordsInspected: STAGE_4B3_UPPER_LIMB_AUDIT.summary.recordsInspected,
      findingCount: STAGE_4B3_UPPER_LIMB_AUDIT.findings.length,
      affectedFieldInstances: STAGE_4B3_UPPER_LIMB_AUDIT.summary.affectedFieldInstances,
    },
    {
      stage: "4B.4",
      label: "Pelvis and lower limb",
      recordsInspected: STAGE_4B4_LOWER_LIMB_AUDIT.summary.recordsInspected,
      findingCount: STAGE_4B4_LOWER_LIMB_AUDIT.findings.length,
      affectedFieldInstances: STAGE_4B4_LOWER_LIMB_AUDIT.summary.affectedFieldInstances,
    },
  ],
  note: "All 206 records received profile-level inspection. The 93 field instances counted here are targeted findings/corrections, not a claim that all 3,090 fields have received independent expert signoff. Remaining fields require continued source-by-source verification and clinical expert review.",
} as const;
