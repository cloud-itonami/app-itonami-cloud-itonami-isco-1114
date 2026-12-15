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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1114 under ADR-2608130100 and ADR-0093.",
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

export const objOfficialOffice = defineObject({
  apiName: "OfficialOffice",
  displayName: "Official Office",
  pluralDisplayName: "Official Offices",
  description: "Represents the administrative office of a senior official within a special-interest organization, scoped to staff-support functions only.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    officeName: str(),
    organizationType: str(),
    governorGateEnabled: bool(),
    lastAuditTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberEngagementRecord = defineObject({
  apiName: "MemberEngagementRecord",
  displayName: "Member Engagement Record",
  pluralDisplayName: "Member Engagement Records",
  description: "Tracks individual member interactions, correspondence, and engagement activities managed by the support actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberAlias: str(),
    engagementChannel: str(),
    engagementScore: dbl(),
    lastContactTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPositionPaperDraft = defineObject({
  apiName: "PositionPaperDraft",
  displayName: "Position Paper Draft",
  pluralDisplayName: "Position Paper Drafts",
  description: "Represents a draft position paper prepared by the support actor for review by the senior official.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    paperTitle: str(),
    draftVersion: int(),
    reviewStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeetingScheduleEntry = defineObject({
  apiName: "MeetingScheduleEntry",
  displayName: "Meeting Schedule Entry",
  pluralDisplayName: "Meeting Schedule Entrys",
  description: "Records scheduled meetings and events associated with the official's office workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meetingSubject: str(),
    scheduledStart: ts(),
    attendeeCount: int(),
    isVirtual: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberConflictEscalation = defineObject({
  apiName: "MemberConflictEscalation",
  displayName: "Member Conflict Escalation",
  pluralDisplayName: "Member Conflict Escalations",
  description: "Tracks escalated member conflicts that require human official intervention, explicitly excluding automated resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conflictCategory: str(),
    severityLevel: int(),
    escalatedToOfficial: bool(),
    escalatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorAuditLedgerEntry = defineObject({
  apiName: "GovernorAuditLedgerEntry",
  displayName: "Governor Audit Ledger Entry",
  pluralDisplayName: "Governor Audit Ledger Entrys",
  description: "Immutable audit record capturing governor-gated actions, authority boundary checks, and actor decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    authorityBoundaryCheck: bool(),
    governorDecision: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOfficeEngagementRecords = defineLink({
  apiName: "officeEngagementRecords",
  one: {
    object: objOfficialOffice,
    metadata: {
      apiName: "engagementRecords",
      displayName: "engagementRecords",
      pluralDisplayName: "engagementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEngagementRecord,
    metadata: {
      apiName: "office",
      displayName: "office",
      pluralDisplayName: "office",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOfficePositionPapers = defineLink({
  apiName: "officePositionPapers",
  one: {
    object: objOfficialOffice,
    metadata: {
      apiName: "positionPapers",
      displayName: "positionPapers",
      pluralDisplayName: "positionPapers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPositionPaperDraft,
    metadata: {
      apiName: "office",
      displayName: "office",
      pluralDisplayName: "office",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOfficeMeetingEntries = defineLink({
  apiName: "officeMeetingEntries",
  one: {
    object: objOfficialOffice,
    metadata: {
      apiName: "meetingEntries",
      displayName: "meetingEntries",
      pluralDisplayName: "meetingEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeetingScheduleEntry,
    metadata: {
      apiName: "office",
      displayName: "office",
      pluralDisplayName: "office",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementConflictEscalations = defineLink({
  apiName: "engagementConflictEscalations",
  one: {
    object: objMemberEngagementRecord,
    metadata: {
      apiName: "conflictEscalations",
      displayName: "conflictEscalations",
      pluralDisplayName: "conflictEscalations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberConflictEscalation,
    metadata: {
      apiName: "engagementRecord",
      displayName: "engagementRecord",
      pluralDisplayName: "engagementRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOfficeAuditEntries = defineLink({
  apiName: "officeAuditEntries",
  one: {
    object: objOfficialOffice,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorAuditLedgerEntry,
    metadata: {
      apiName: "office",
      displayName: "office",
      pluralDisplayName: "office",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMemberEngagement = defineCreateObjectAction({
  objectType: objMemberEngagementRecord,
  apiName: "register-member-engagement",
  displayName: "Register Member Engagement",
  description: "Creates a new member engagement record for a contact event, logging the channel and initial interaction details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberAlias: reqStr(),
    engagementChannel: reqStr(),
    engagementScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiatePositionPaperDraft = defineCreateObjectAction({
  objectType: objPositionPaperDraft,
  apiName: "initiate-position-paper-draft",
  displayName: "Initiate Position Paper Draft",
  description: "Creates a new position paper draft at version 1 with review status set to draft, for subsequent official review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    paperTitle: reqStr(),
    draftVersion: reqInt(),
    reviewStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleOfficeMeeting = defineCreateObjectAction({
  objectType: objMeetingScheduleEntry,
  apiName: "schedule-office-meeting",
  displayName: "Schedule Office Meeting",
  description: "Adds a new meeting entry to the office schedule with subject, time, and attendee information.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    meetingSubject: reqStr(),
    scheduledStart: reqTs(),
    attendeeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateMemberConflict = defineCreateObjectAction({
  objectType: objMemberConflictEscalation,
  apiName: "escalate-member-conflict",
  displayName: "Escalate Member Conflict",
  description: "Creates an escalation record for a member conflict, flagging it for human official review and explicitly preventing automated resolution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    conflictCategory: reqStr(),
    severityLevel: reqInt(),
    escalatedToOfficial: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorAudit = defineCreateObjectAction({
  objectType: objGovernorAuditLedgerEntry,
  apiName: "record-governor-audit",
  displayName: "Record Governor Audit",
  description: "Appends an immutable audit ledger entry capturing the governor decision and authority boundary check result for any actor action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    authorityBoundaryCheck: reqBool(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
