export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3143" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-314-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.forestrytechniciansupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3143" as const;
export const ONTOLOGY_DISPLAY_NAME = "Forestry Technician Technical Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 3143 Forestry Technicians, modelling field assessments, test protocols, risk flags, and scheduled site visits for registered forest stands under a governor-gated actor th" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/forestry-technician-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TechnicianRegistration": "entityId",
  "ForestStand": "entityId",
  "FieldAssessment": "entityId",
  "TestProtocol": "entityId",
  "RiskFlag": "entityId",
  "ScheduledSiteVisit": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-technician": {
    "objectType": "TechnicianRegistration",
    "primaryKey": "entityId"
  },
  "submit-field-assessment": {
    "objectType": "FieldAssessment",
    "primaryKey": "entityId"
  },
  "raise-risk-flag": {
    "objectType": "RiskFlag",
    "primaryKey": "entityId"
  },
  "schedule-site-visit": {
    "objectType": "ScheduledSiteVisit",
    "primaryKey": "entityId"
  },
  "record-test-result": {
    "objectType": "TestProtocol",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
