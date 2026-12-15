import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleOfficeMeeting {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attendeeCount: {
      displayName: 'AttendeeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVirtual: {
      displayName: 'IsVirtual';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    meetingSubject: {
      displayName: 'MeetingSubject';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Adds a new meeting entry to the office schedule with subject, time, and attendee information.
   */
  export interface Params {
    readonly attendeeCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVirtual?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly meetingSubject: ActionParam.PrimitiveType<'string'>;

    readonly scheduledStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new meeting entry to the office schedule with subject, time, and attendee information.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleOfficeMeeting.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleOfficeMeeting.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new meeting entry to the office schedule with subject, time, and attendee information.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} attendeeCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVirtual]
 * @param {ActionParam.PrimitiveType<"string">} meetingSubject
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleOfficeMeeting extends ActionDefinition<scheduleOfficeMeeting.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleOfficeMeeting';
    description: 'Adds a new meeting entry to the office schedule with subject, time, and attendee information.';
    displayName: 'Schedule Office Meeting';
    modifiedEntities: {
      MeetingScheduleEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleOfficeMeeting.ParamsDefinition;
    rid: 'ri.action.schedule-office-meeting';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-office-meeting';

    signatures: scheduleOfficeMeeting.Signatures;
  };
  apiName: 'scheduleOfficeMeeting';
  type: 'action';
  unsanitizedApiName: 'schedule-office-meeting';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleOfficeMeeting: scheduleOfficeMeeting = {
  apiName: 'scheduleOfficeMeeting',
  type: 'action',
  unsanitizedApiName: 'schedule-office-meeting',
  osdkMetadata: $osdkMetadata,
};
