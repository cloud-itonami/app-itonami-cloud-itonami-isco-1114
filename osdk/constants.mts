export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1114" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-111-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.seniorofficialadminsupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1114" as const;
export const ONTOLOGY_DISPLAY_NAME = "Senior Official Administrative Support" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a staff-support actor assisting a senior official's office at a special-interest organization, covering member engagement, correspondence, scheduling, and position-paper drafting under go" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/senior-official-admin-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OfficialOffice": "entityId",
  "MemberEngagementRecord": "entityId",
  "PositionPaperDraft": "entityId",
  "MeetingScheduleEntry": "entityId",
  "MemberConflictEscalation": "entityId",
  "GovernorAuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-member-engagement": {
    "objectType": "MemberEngagementRecord",
    "primaryKey": "entityId"
  },
  "initiate-position-paper-draft": {
    "objectType": "PositionPaperDraft",
    "primaryKey": "entityId"
  },
  "schedule-office-meeting": {
    "objectType": "MeetingScheduleEntry",
    "primaryKey": "entityId"
  },
  "escalate-member-conflict": {
    "objectType": "MemberConflictEscalation",
    "primaryKey": "entityId"
  },
  "record-governor-audit": {
    "objectType": "GovernorAuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
