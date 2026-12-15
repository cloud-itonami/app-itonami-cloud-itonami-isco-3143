import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3143 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTechnicianRegistration = defineObject({
  apiName: "TechnicianRegistration",
  displayName: "Technician Registration",
  pluralDisplayName: "Technician Registrations",
  description: "A registered forestry technician (ISCO-08 3143) with credentials, specialisation, and certification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    technicianName: str(),
    iscoCode: str(),
    certificationLevel: str(),
    specialisationArea: str(),
    registrationDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForestStand = defineObject({
  apiName: "ForestStand",
  displayName: "Forest Stand",
  pluralDisplayName: "Forest Stands",
  description: "A registered forest stand under management, with geographic, ecological, and operational attributes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    standName: str(),
    geographicZone: str(),
    totalAreaHectares: dbl(),
    dominantSpecies: str(),
    standAgeYears: int(),
    managementStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldAssessment = defineObject({
  apiName: "FieldAssessment",
  displayName: "Field Assessment",
  pluralDisplayName: "Field Assessments",
  description: "A proposed field assessment by a technician for a forest stand, including observations, measurements, and recommendations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    assessmentType: str(),
    observationNotes: str(),
    recommendationSummary: str(),
    proposalStatus: str(),
    governorApprovalRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestProtocol = defineObject({
  apiName: "TestProtocol",
  displayName: "Test Protocol",
  pluralDisplayName: "Test Protocols",
  description: "A proposed test protocol for evaluating forest stand conditions, including methodology, expected outcomes, and results.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    protocolName: str(),
    methodologyDescription: str(),
    expectedOutcome: str(),
    actualResult: str(),
    testDate: ts(),
    resultPass: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskFlag = defineObject({
  apiName: "RiskFlag",
  displayName: "Risk Flag",
  pluralDisplayName: "Risk Flags",
  description: "A proposed risk flag raised by a technician regarding pest, disease, wildfire, or other hazards affecting a forest stand.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    riskCategory: str(),
    riskSeverity: str(),
    riskDescription: str(),
    flaggedDate: ts(),
    escalationRequired: bool(),
    mitigationProposed: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScheduledSiteVisit = defineObject({
  apiName: "ScheduledSiteVisit",
  displayName: "Scheduled Site Visit",
  pluralDisplayName: "Scheduled Site Visits",
  description: "A proposed scheduled site visit to a forest stand, including purpose, timing, and required personnel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    visitPurpose: str(),
    scheduledDate: ts(),
    requiredPersonnel: int(),
    visitStatus: str(),
    humanSignOffRequired: bool(),
    visitNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTechnicianConductsAssessment = defineLink({
  apiName: "technicianConductsAssessment",
  one: {
    object: objTechnicianRegistration,
    metadata: {
      apiName: "assessmentRecords",
      displayName: "assessmentRecords",
      pluralDisplayName: "assessmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldAssessment,
    metadata: {
      apiName: "conductingTechnician",
      displayName: "conductingTechnician",
      pluralDisplayName: "conductingTechnician",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentCoversStand = defineLink({
  apiName: "assessmentCoversStand",
  one: {
    object: objFieldAssessment,
    metadata: {
      apiName: "coveredStands",
      displayName: "coveredStands",
      pluralDisplayName: "coveredStands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForestStand,
    metadata: {
      apiName: "assessmentRecord",
      displayName: "assessmentRecord",
      pluralDisplayName: "assessmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStandHasTestProtocol = defineLink({
  apiName: "standHasTestProtocol",
  one: {
    object: objForestStand,
    metadata: {
      apiName: "testProtocols",
      displayName: "testProtocols",
      pluralDisplayName: "testProtocols",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestProtocol,
    metadata: {
      apiName: "parentStand",
      displayName: "parentStand",
      pluralDisplayName: "parentStand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStandHasRiskFlag = defineLink({
  apiName: "standHasRiskFlag",
  one: {
    object: objForestStand,
    metadata: {
      apiName: "riskFlags",
      displayName: "riskFlags",
      pluralDisplayName: "riskFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiskFlag,
    metadata: {
      apiName: "parentStand",
      displayName: "parentStand",
      pluralDisplayName: "parentStand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTechnicianProposesVisit = defineLink({
  apiName: "technicianProposesVisit",
  one: {
    object: objTechnicianRegistration,
    metadata: {
      apiName: "proposedVisits",
      displayName: "proposedVisits",
      pluralDisplayName: "proposedVisits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScheduledSiteVisit,
    metadata: {
      apiName: "proposingTechnician",
      displayName: "proposingTechnician",
      pluralDisplayName: "proposingTechnician",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterTechnician = defineCreateObjectAction({
  objectType: objTechnicianRegistration,
  apiName: "register-technician",
  displayName: "Register Technician",
  description: "Register a new forestry technician with credentials, specialisation, and certification details under governor oversight.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    technicianName: reqStr(),
    iscoCode: reqStr(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitFieldAssessment = defineCreateObjectAction({
  objectType: objFieldAssessment,
  apiName: "submit-field-assessment",
  displayName: "Submit Field Assessment",
  description: "Submit a proposed field assessment for a forest stand, routed through the governor for approval gating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    assessmentType: reqStr(),
    observationNotes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseRiskFlag = defineCreateObjectAction({
  objectType: objRiskFlag,
  apiName: "raise-risk-flag",
  displayName: "Raise Risk Flag",
  description: "Raise a risk flag for pest, disease, wildfire, or other hazards on a forest stand, with mandatory escalation for critical risks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    riskCategory: reqStr(),
    riskSeverity: reqStr(),
    riskDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleSiteVisit = defineCreateObjectAction({
  objectType: objScheduledSiteVisit,
  apiName: "schedule-site-visit",
  displayName: "Schedule Site Visit",
  description: "Propose a scheduled site visit to a forest stand, requiring human sign-off for critical visits.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    visitPurpose: reqStr(),
    scheduledDate: reqTs(),
    requiredPersonnel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTestResult = defineCreateObjectAction({
  objectType: objTestProtocol,
  apiName: "record-test-result",
  displayName: "Record Test Result",
  description: "Record the actual result of a test protocol execution and evaluate pass/fail against expected outcomes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    protocolName: reqStr(),
    methodologyDescription: reqStr(),
    expectedOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
