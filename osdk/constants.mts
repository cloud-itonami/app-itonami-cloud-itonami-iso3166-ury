export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-ury" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iso3166urymarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Ury" as const;
export const ONTOLOGY_DISPLAY_NAME = "Uruguay Public-Sector Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent Market-Entry Compliance Governor that guides an incorporated operator through Uruguay's public-procurement registration, local business/tax registration, and local-content" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iso3166-ury-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorBlueprint": "entityId",
  "ProcurementRegistration": "entityId",
  "TaxRegistration": "entityId",
  "RegulatoryChange": "entityId",
  "ComplianceGovernor": "entityId",
  "LocalContentRule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-procurement-registration": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "entityId"
  },
  "register-tax-entity": {
    "objectType": "TaxRegistration",
    "primaryKey": "entityId"
  },
  "monitor-regulatory-change": {
    "objectType": "RegulatoryChange",
    "primaryKey": "entityId"
  },
  "activate-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  },
  "evaluate-local-content-eligibility": {
    "objectType": "LocalContentRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
