import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objOperatorBlueprint = defineObject({
  apiName: "OperatorBlueprint",
  displayName: "Operator Blueprint",
  pluralDisplayName: "Operator Blueprints",
  description: "An already-incorporated OSS business fork (e.g. cloud-itonami-cofog-UY, cloud-itonami-isco-UY) that seeks entry into the Uruguayan public-procurement market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    forkCode: str(),
    incorporationDate: ts(),
    isRoboticsFree: bool(),
    requiredTechnologies: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistration = defineObject({
  apiName: "ProcurementRegistration",
  displayName: "Procurement Registration",
  pluralDisplayName: "Procurement Registrations",
  description: "A registration record for an operator to participate in Uruguayan public-procurement tenders (e.g. DGA, BPS, MEP portals).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    portalName: str(),
    registrationStatus: str(),
    submittedAt: ts(),
    documentChecklistCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxRegistration = defineObject({
  apiName: "TaxRegistration",
  displayName: "Tax Registration",
  pluralDisplayName: "Tax Registrations",
  description: "A local business and tax registration record with Uruguayan authorities (DGI, Intendencia, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rutNumber: str(),
    ivaStatus: str(),
    registrationDate: ts(),
    isLocalContentEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryChange = defineObject({
  apiName: "RegulatoryChange",
  displayName: "Regulatory Change",
  pluralDisplayName: "Regulatory Changes",
  description: "A monitored regulatory change affecting Uruguayan public-procurement or market-entry requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    changeDescription: str(),
    effectiveDate: ts(),
    impactSeverity: int(),
    isMonitored: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Market-Entry Compliance Governor",
  pluralDisplayName: "Market-Entry Compliance Governors",
  description: "An independent digital/data service entity that navigates public-procurement registration, tax registration, and local-content rules on behalf of an operator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    iso3166Code: str(),
    auditLedgerEnabled: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLocalContentRule = defineObject({
  apiName: "LocalContentRule",
  displayName: "Local-Content Rule",
  pluralDisplayName: "Local-Content Rules",
  description: "A Uruguayan local-content preference rule that affects procurement eligibility and scoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    preferenceWeight: dbl(),
    applicableSector: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasRegistration = defineLink({
  apiName: "operatorHasRegistration",
  one: {
    object: objOperatorBlueprint,
    metadata: {
      apiName: "procurementRegistrations",
      displayName: "procurementRegistrations",
      pluralDisplayName: "procurementRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "operatorBlueprint",
      displayName: "operatorBlueprint",
      pluralDisplayName: "operatorBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorHasTaxRegistration = defineLink({
  apiName: "operatorHasTaxRegistration",
  one: {
    object: objOperatorBlueprint,
    metadata: {
      apiName: "taxRegistrations",
      displayName: "taxRegistrations",
      pluralDisplayName: "taxRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxRegistration,
    metadata: {
      apiName: "operatorBlueprint",
      displayName: "operatorBlueprint",
      pluralDisplayName: "operatorBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorMonitorsRegulation = defineLink({
  apiName: "governorMonitorsRegulation",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "monitoredChanges",
      displayName: "monitoredChanges",
      pluralDisplayName: "monitoredChanges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryChange,
    metadata: {
      apiName: "complianceGovernor",
      displayName: "complianceGovernor",
      pluralDisplayName: "complianceGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorServesOperator = defineLink({
  apiName: "governorServesOperator",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "servedOperators",
      displayName: "servedOperators",
      pluralDisplayName: "servedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorBlueprint,
    metadata: {
      apiName: "complianceGovernor",
      displayName: "complianceGovernor",
      pluralDisplayName: "complianceGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationSubjectToRule = defineLink({
  apiName: "registrationSubjectToRule",
  one: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLocalContentRule,
    metadata: {
      apiName: "procurementRegistration",
      displayName: "procurementRegistration",
      pluralDisplayName: "procurementRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitProcurementRegistration = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "submit-procurement-registration",
  displayName: "Submit Procurement Registration",
  description: "Creates or updates a procurement registration record for an operator on a Uruguayan government portal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    portalName: reqStr(),
    registrationStatus: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterTaxEntity = defineCreateObjectAction({
  objectType: objTaxRegistration,
  apiName: "register-tax-entity",
  displayName: "Register Tax Entity",
  description: "Initiates or completes a local business/tax registration (RUT, IVA) for an operator in Uruguay.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rutNumber: reqStr(),
    ivaStatus: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMonitorRegulatoryChange = defineCreateObjectAction({
  objectType: objRegulatoryChange,
  apiName: "monitor-regulatory-change",
  displayName: "Monitor Regulatory Change",
  description: "Records a new or updated regulatory change and flags it for governor review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    changeDescription: reqStr(),
    effectiveDate: reqTs(),
    impactSeverity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "activate-compliance-governor",
  displayName: "Activate Compliance Governor",
  description: "Activates a Market-Entry Compliance Governor instance for a specific ISO 3166 country code.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorName: reqStr(),
    iso3166Code: reqStr(),
    auditLedgerEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateLocalContentEligibility = defineCreateObjectAction({
  objectType: objLocalContentRule,
  apiName: "evaluate-local-content-eligibility",
  displayName: "Evaluate Local-Content Eligibility",
  description: "Assesses whether an operator meets local-content preference criteria under current rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    preferenceWeight: reqDbl(),
    applicableSector: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
