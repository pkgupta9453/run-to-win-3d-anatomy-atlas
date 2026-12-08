export interface Stage4BUpperLimbAuditFinding {
  boneId: string;
  affectedBoneIds: string[];
  field: string;
  disposition: "corrected" | "reclassified-variable";
  originalStatement: string;
  correctedStatement: string;
  rationale: string;
  supportingSourceIds: string[];
}

export const STAGE_4B3_UPPER_LIMB_AUDIT = {
  stage: "4B.3",
  scope: "Upper limb and hand; targeted field corrections in all eight carpal bone types",
  recordsInspected: 64,
  affectedCarpalRecords: 16,
  affectedBoneIds: [
      "ap-carpal-scaphoid-L",
      "ap-carpal-scaphoid-R",
      "ap-carpal-lunate-L",
      "ap-carpal-lunate-R",
      "ap-carpal-triquetrum-L",
      "ap-carpal-triquetrum-R",
      "ap-carpal-pisiform-L",
      "ap-carpal-pisiform-R",
      "ap-carpal-trapezium-L",
      "ap-carpal-trapezium-R",
      "ap-carpal-trapezoid-L",
      "ap-carpal-trapezoid-R",
      "ap-carpal-capitate-L",
      "ap-carpal-capitate-R",
      "ap-carpal-hamate-L",
      "ap-carpal-hamate-R"
  ],
  fieldsWithSpecificFindings: 3,
  affectedFieldInstances: 34,
  findings: [
    {
      boneId: "ap-carpal-scaphoid-L",
      affectedBoneIds: ["ap-carpal-scaphoid-L","ap-carpal-scaphoid-R","ap-carpal-lunate-L","ap-carpal-lunate-R","ap-carpal-triquetrum-L","ap-carpal-triquetrum-R","ap-carpal-pisiform-L","ap-carpal-pisiform-R","ap-carpal-trapezium-L","ap-carpal-trapezium-R","ap-carpal-trapezoid-L","ap-carpal-trapezoid-R","ap-carpal-capitate-L","ap-carpal-capitate-R","ap-carpal-hamate-L","ap-carpal-hamate-R"],
      field: "jointNames",
      disposition: "corrected",
      originalStatement: "A generic list assigned intercarpal plane joints and carpometacarpal synovial joints to every carpal bone.",
      correctedStatement: "Joint names are now bone-specific: radiocarpal and midcarpal relationships for proximal-row bones; pisotriquetral joint for pisiform; and the appropriate intercarpal and carpometacarpal joints for each distal-row bone.",
      rationale: "The proximal row does not articulate directly with metacarpals. The pisiform articulates with the triquetrum and is not part of the radiocarpal joint. Distal-row carpals have distinct metacarpal articulations and joint classifications.",
      supportingSourceIds: ["s3b-statpearls-carpal-bones", "s3b-statpearls-hand-bones"],
    },
    {
      boneId: "ap-carpal-scaphoid-L",
      affectedBoneIds: ["ap-carpal-scaphoid-L","ap-carpal-scaphoid-R","ap-carpal-lunate-L","ap-carpal-lunate-R","ap-carpal-triquetrum-L","ap-carpal-triquetrum-R","ap-carpal-pisiform-L","ap-carpal-pisiform-R","ap-carpal-trapezium-L","ap-carpal-trapezium-R","ap-carpal-trapezoid-L","ap-carpal-trapezoid-R","ap-carpal-capitate-L","ap-carpal-capitate-R","ap-carpal-hamate-L","ap-carpal-hamate-R"],
      field: "bloodSupply",
      disposition: "corrected",
      originalStatement: "All carpal bones shared a generic verified statement about dorsal and palmar carpal arterial networks.",
      correctedStatement: "Blood-supply descriptions now distinguish the scaphoid's distal-entry retrograde supply, the lunate's variable one- versus two-area pattern, and the separately described intraosseous patterns of triquetrum, pisiform, trapezium, trapezoid, capitate and hamate.",
      rationale: "The cited StatPearls review describes bone-specific intraosseous vascular patterns, including the scaphoid's retrograde supply and differences in intraosseous anastomoses. A generic regional arterial network description was insufficient for bone-specific research.",
      supportingSourceIds: ["s3b-statpearls-carpal-bones"],
    },
    {
      boneId: "ap-carpal-lunate-L",
      affectedBoneIds: ["ap-carpal-lunate-L", "ap-carpal-lunate-R"],
      field: "articulations",
      disposition: "reclassified-variable",
      originalStatement: "The lunate's hamate articulation was described as sometimes present, but the field status was verified.",
      correctedStatement: "The hamate facet is retained as an anatomical variant and the lunate articulation field is now marked variable.",
      rationale: "A type II lunate may have an additional hamate facet; this is not universal and should not carry an unconditional verified status.",
      supportingSourceIds: ["s3b-statpearls-carpal-bones"],
    },
  ],
  summary: {
    recordsInspected: 64,
    affectedCarpalRecords: 16,
    fieldsWithSpecificFindings: 3,
    affectedFieldInstances: 34,
    statementsCorrected: 2,
    claimsReclassifiedVariable: 1,
    fullFieldByFieldSignoff: false,
    note: "The 64 upper-limb records were inspected at profile level. This targeted ledger records specific carpal findings and does not claim complete field-by-field signoff for all 960 Stage 3B fields.",
  },
} as const;
