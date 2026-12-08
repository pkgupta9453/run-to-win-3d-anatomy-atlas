export type Stage4BAuditDisposition = "corrected" | "downgraded" | "terminology-corrected";

export interface Stage4BAuditFinding {
  boneId: string;
  affectedBoneIds?: string[];
  field: string;
  disposition: Stage4BAuditDisposition;
  originalStatement: string;
  correctedStatement: string;
  rationale: string;
  supportingSourceIds: string[];
}

export const STAGE_4B1_SKULL_AUDIT = {
  stage: "4B.1",
  scope: "Skull and facial bones",
  inspectedBoneCount: 22,
  inspectedBoneIds: [
    "ax-cran-frontal",
    "ax-cran-parietal-L", "ax-cran-parietal-R",
    "ax-cran-temporal-L", "ax-cran-temporal-R",
    "ax-cran-occipital",
    "ax-cran-sphenoid",
    "ax-cran-ethmoid",
    "ax-face-mandible",
    "ax-face-maxilla-L", "ax-face-maxilla-R",
    "ax-face-zygomatic-L", "ax-face-zygomatic-R",
    "ax-face-nasal-L", "ax-face-nasal-R",
    "ax-face-lacrimal-L", "ax-face-lacrimal-R",
    "ax-face-palatine-L", "ax-face-palatine-R",
    "ax-face-vomer",
    "ax-face-inferior-concha-L", "ax-face-inferior-concha-R",
  ] as const,
  // The 22 profiles were inspected. This count deliberately records only fields
  // with a specific evidence-backed finding, not all 330 possible field slots.
  fieldsWithSpecificFindings: 6,
  affectedFieldInstances: 9,
  sourceMetadataFindings: [
    {
      sourceId: "herring-ochareon-2016-zygomatic-vascularization",
      originalScope: "Vascular study distinguishing osseous from periosteal vessels in juvenile pigs; discussion identifies maxillary artery and infraorbital branch as primary human zygomatic-arch bone supply.",
      correctedScope: "Cadaveric vascular study of the juvenile pig zygomatic arch, demonstrating separation of osseous and periosteal vascular territories; it is not a direct human intraosseous supply study.",
      rationale: "The indexed article describes young pigs (Sus scrofa) as the study subjects. Its findings must not be represented as direct human vascular mapping.",
    },
  ],
  findings: [
    {
      boneId: "ax-face-lacrimal-L",
      affectedBoneIds: ["ax-face-lacrimal-L", "ax-face-lacrimal-R"],
      field: "nerveRelationships",
      disposition: "corrected",
      originalStatement: "Nasolacrimal duct passes in the bony canal formed by the lacrimal groove and maxilla; this is a duct pathway, not a nerve relationship.",
      correctedStatement: "No named nerve passes through the lacrimal bone. The nasolacrimal duct is a drainage structure, not a nerve relationship; adjacent medial orbital sensory branches are not established here as direct bony passageways.",
      rationale: "The original statement explicitly described a duct rather than a nerve, so it did not belong in the nerve-relationship field. OpenStax describes the lacrimal drainage pathway separately from neural passageways.",
      supportingSourceIds: ["openstax-skull-7-2"],
    },
    {
      boneId: "ax-cran-ethmoid",
      field: "jointNames",
      disposition: "terminology-corrected",
      originalStatement: "Front ethmoidal suture",
      correctedStatement: "Frontoethmoidal suture",
      rationale: "Corrected the anatomical compound adjective to the standard frontoethmoidal form.",
      supportingSourceIds: ["openstax-skull-7-2", "statpearls-ethmoid-bone"],
    },
    {
      boneId: "ax-cran-temporal-L",
      affectedBoneIds: ["ax-cran-temporal-L", "ax-cran-temporal-R"],
      field: "jointNames",
      disposition: "corrected",
      originalStatement: "Squamous, parietomastoid and occipitomastoid sutures; temporomandibular joint.",
      correctedStatement: "Squamous, parietomastoid, occipitomastoid and temporozygomatic sutures; sphenosquamous suture; petro-occipital and sphenopetrosal synchondroses (developmental joints, typically fused in adults); temporomandibular joint.",
      rationale: "The prior list omitted several named temporal articulations. The Complete Anatomy temporal-bone reference distinguishes the temporozygomatic and sphenosquamous sutures from petro-occipital and sphenopetrosal synchondroses.",
      supportingSourceIds: ["statpearls-skull", "elsevier-complete-anatomy-temporal-bone"],
    },
    {
      boneId: "ax-cran-sphenoid",
      field: "jointNames",
      disposition: "terminology-corrected",
      originalStatement: "Sphenopetrosal suture; incomplete listing of sphenoid sutures and synchondroses.",
      correctedStatement: "Sphenofrontal, sphenoparietal, sphenosquamous, sphenozygomatic, sphenoethmoidal, sphenopalatine and sphenovomerine sutures; spheno-occipital and sphenopetrosal synchondroses (developmental joints, typically fused in adults).",
      rationale: "The sphenopetrosal and spheno-occipital relationships are synchondroses rather than ordinary sutures; the list was expanded to match the documented articulations.",
      supportingSourceIds: ["statpearls-sphenoid-bone", "elsevier-complete-anatomy-sphenoid-bone"],
    },
    {
      boneId: "ax-cran-occipital",
      field: "bloodSupply",
      disposition: "downgraded",
      originalStatement: "The occipital artery supplies the occipital region; its mastoid branch specifically supplies mastoid air cells, diploe and dura mater.",
      correctedStatement: "Pending: regional occipital scalp supply does not establish intraosseous or diploic supply to the occipital bone. The cited mastoid-branch diploic supply concerns the mastoid/temporal region, not the occipital bone.",
      rationale: "The source distinguishes scalp/regional occipital artery territory from mastoid-region vascular supply. The original combined different anatomical territories and could imply an unsupported direct supply to occipital bone.",
      supportingSourceIds: ["statpearls-occipital-bone"],
    },
    {
      boneId: "ax-face-zygomatic-L",
      affectedBoneIds: ["ax-face-zygomatic-L", "ax-face-zygomatic-R"],
      field: "bloodSupply",
      disposition: "downgraded",
      originalStatement: "The zygomatic arch bones receive primary arterial supply from the maxillary artery and its infraorbital branch, with anastomoses to facial-artery branches supplying the periosteum.",
      correctedStatement: "Pending: the cited vascular study directly mapped osseous and periosteal vessels in young pigs and discusses human arterial supply separately; it does not establish a direct human intraosseous arterial map for the zygomatic bone.",
      rationale: "The cited evidence is not a direct human intraosseous vascular map. A conservative pending status is more appropriate than presenting animal findings and discussion as established human bone-specific supply.",
      supportingSourceIds: ["herring-ochareon-2016-zygomatic-vascularization"],
    },
  ] satisfies Stage4BAuditFinding[],
  summary: {
    recordsInspected: 22,
    fieldsWithSpecificFindings: 6,
    affectedFieldInstances: 9,
    statementsCorrected: 4,
    claimsDowngradedToPending: 2,
    unsupportedStatementsRemoved: 0,
    sourceMetadataCorrections: 1,
    fullFieldByFieldSignoff: false,
    note: "This is an initial targeted audit, not a declaration that all 330 field slots across the 22 records have received independent field-by-field signoff.",
  },
} as const;
