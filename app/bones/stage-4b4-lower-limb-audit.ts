export interface Stage4BLowerLimbAuditFinding {
  boneId: string;
  affectedBoneIds: string[];
  field: string;
  disposition: "corrected" | "reclassified-variable" | "downgraded-pending";
  originalStatement: string;
  correctedStatement: string;
  rationale: string;
  supportingSourceIds: string[];
}

export const STAGE_4B4_LOWER_LIMB_AUDIT = {
  stage: "4B.4",
  scope: "Pelvis and lower limb; targeted tarsal and metatarsal corrections",
  recordsInspected: 62,
  affectedBoneIds: [
      "ap-tarsal-talus-L",
      "ap-tarsal-talus-R",
      "ap-tarsal-calcaneus-L",
      "ap-tarsal-calcaneus-R",
      "ap-tarsal-navicular-L",
      "ap-tarsal-navicular-R",
      "ap-tarsal-cuboid-L",
      "ap-tarsal-cuboid-R",
      "ap-tarsal-medial-cuneiform-L",
      "ap-tarsal-medial-cuneiform-R",
      "ap-tarsal-intermediate-cuneiform-L",
      "ap-tarsal-intermediate-cuneiform-R",
      "ap-tarsal-lateral-cuneiform-L",
      "ap-tarsal-lateral-cuneiform-R",
      "ap-metatarsal-1-L",
      "ap-metatarsal-1-R",
      "ap-metatarsal-2-L",
      "ap-metatarsal-2-R",
      "ap-metatarsal-3-L",
      "ap-metatarsal-3-R",
      "ap-metatarsal-4-L",
      "ap-metatarsal-4-R",
      "ap-metatarsal-5-L",
      "ap-metatarsal-5-R"
  ],
  fieldsWithSpecificFindings: 6,
  affectedFieldInstances: 40,
  findings: [
    {
      boneId: "ap-tarsal-talus-L",
      affectedBoneIds: ["ap-tarsal-talus-L","ap-tarsal-talus-R","ap-tarsal-calcaneus-L","ap-tarsal-calcaneus-R","ap-tarsal-navicular-L","ap-tarsal-navicular-R","ap-tarsal-cuboid-L","ap-tarsal-cuboid-R","ap-tarsal-medial-cuneiform-L","ap-tarsal-medial-cuneiform-R","ap-tarsal-intermediate-cuneiform-L","ap-tarsal-intermediate-cuneiform-R","ap-tarsal-lateral-cuneiform-L","ap-tarsal-lateral-cuneiform-R"],
      field: "jointNames",
      disposition: "corrected",
      originalStatement: "Generic intertarsal plane synovial joints were assigned to every tarsal.",
      correctedStatement: "Tarsal joint names and classifications are bone-specific, distinguishing talocrural hinge, subtalar plane, talonavicular ball-and-socket, calcaneocuboid saddle, cuneonavicular/intercuneiform plane and tarsometatarsal plane joints.",
      rationale: "Not all intertarsal joints share the same morphology or classification. The prior generic statement obscured important talonavicular and calcaneocuboid joint types and failed to identify each bone's actual joint complex.",
      supportingSourceIds: ["s3cd-statpearls-foot-ankle"],
    },
    {
      boneId: "ap-tarsal-talus-L",
      affectedBoneIds: ["ap-tarsal-talus-L","ap-tarsal-talus-R","ap-tarsal-calcaneus-L","ap-tarsal-calcaneus-R","ap-tarsal-navicular-L","ap-tarsal-navicular-R","ap-tarsal-cuboid-L","ap-tarsal-cuboid-R","ap-tarsal-medial-cuneiform-L","ap-tarsal-medial-cuneiform-R","ap-tarsal-intermediate-cuneiform-L","ap-tarsal-intermediate-cuneiform-R","ap-tarsal-lateral-cuneiform-L","ap-tarsal-lateral-cuneiform-R"],
      field: "bloodSupply",
      disposition: "downgraded-pending",
      originalStatement: "A generic dorsal and plantar arterial network description was marked verified for every non-talus tarsal bone.",
      correctedStatement: "The talus retains its bone-specific vascular description; the other tarsal bones now retain pending status until their individual intraosseous supply is adequately sourced.",
      rationale: "Regional foot arterial networks do not by themselves establish the individual intraosseous vascular pattern for each tarsal bone. The generic verified statement was not sufficiently bone-specific.",
      supportingSourceIds: ["s3cd-statpearls-foot-ankle"],
    },
    {
      boneId: "ap-tarsal-navicular-L",
      affectedBoneIds: ["ap-tarsal-navicular-L", "ap-tarsal-navicular-R", "ap-tarsal-cuboid-L", "ap-tarsal-cuboid-R"],
      field: "articulations",
      disposition: "reclassified-variable",
      originalStatement: "Accessory naviculocuboid facet was described as variable but the articulation field remained verified.",
      correctedStatement: "The navicular/cuboid articulation field is marked variable where an accessory naviculocuboid facet may occur.",
      rationale: "A possible accessory facet is a genuine anatomical variant and should not be represented as an unconditional verified articulation.",
      supportingSourceIds: ["s3cd-statpearls-foot-ankle"],
    },
    {
      boneId: "ap-metatarsal-1-L",
      affectedBoneIds: ["ap-metatarsal-1-L", "ap-metatarsal-1-R"],
      field: "muscleAttachments",
      disposition: "corrected",
      originalStatement: "Adductor hallucis was listed as attaching to the first metatarsophalangeal complex in the first metatarsal's direct muscle-attachment field.",
      correctedStatement: "Removed adductor hallucis from direct first-metatarsal attachments; retained fibularis longus, tibialis anterior and first dorsal interosseous attachments.",
      rationale: "Adductor hallucis inserts on the hallux proximal phalanx/sesamoid complex; it is not a direct muscle attachment to the first metatarsal.",
      supportingSourceIds: ["s3cd-statpearls-foot-ankle"],
    },
    {
      boneId: "ap-metatarsal-5-L",
      affectedBoneIds: ["ap-metatarsal-5-L", "ap-metatarsal-5-R"],
      field: "muscleAttachments",
      disposition: "corrected",
      originalStatement: "Abductor digiti minimi was listed as originating from the base/tuberosity of the fifth metatarsal.",
      correctedStatement: "Removed abductor digiti minimi from direct fifth-metatarsal attachments; retained fibularis brevis and fibularis tertius insertions.",
      rationale: "Abductor digiti minimi primarily originates from the calcaneal tuberosity and plantar aponeurosis, not the fifth metatarsal base.",
      supportingSourceIds: ["s3cd-statpearls-foot-ankle"],
    },
    {
      boneId: "ap-metatarsal-2-L",
      affectedBoneIds: ["ap-metatarsal-2-L", "ap-metatarsal-2-R", "ap-metatarsal-3-L", "ap-metatarsal-3-R", "ap-metatarsal-4-L", "ap-metatarsal-4-R"],
      field: "muscleAttachments",
      disposition: "reclassified-variable",
      originalStatement: "Tibialis posterior variable slips to central metatarsal bases were included in a verified muscle-attachment field.",
      correctedStatement: "The central metatarsal attachment field is now variable, retaining the possibility of accessory tibialis posterior slips without presenting them as universal.",
      rationale: "Tibialis posterior has variable expansions to central metatarsal bases; a variable status better represents the documented variation.",
      supportingSourceIds: ["s3cd-statpearls-foot-ankle"],
    },
  ],
  summary: {
    recordsInspected: 62,
    affectedTarsalRecords: 14,
    affectedMetatarsalRecords: 10,
    fieldsWithSpecificFindings: 6,
    affectedFieldInstances: 40,
    statementsCorrected: 3,
    claimsReclassifiedVariable: 3,
    claimsDowngradedPending: 12,
    fullFieldByFieldSignoff: false,
    note: "The 62 pelvic/lower-limb profiles were inspected. This targeted ledger records specific tarsal and metatarsal findings; it does not claim independent field-by-field signoff for all 930 Stage 3C/3D fields.",
  },
} as const;
