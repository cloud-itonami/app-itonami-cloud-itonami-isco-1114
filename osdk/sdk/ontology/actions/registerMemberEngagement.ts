import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMemberEngagement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    engagementChannel: {
      displayName: 'EngagementChannel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    engagementScore: {
      displayName: 'EngagementScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    lastContactTimestamp: {
      displayName: 'LastContactTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberAlias: {
      displayName: 'MemberAlias';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Creates a new member engagement record for a contact event, logging the channel and initial interaction details.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementChannel: ActionParam.PrimitiveType<'string'>;

    readonly engagementScore: ActionParam.PrimitiveType<'double'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastContactTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberAlias: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new member engagement record for a contact event, logging the channel and initial interaction details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMemberEngagement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMemberEngagement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new member engagement record for a contact event, logging the channel and initial interaction details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} engagementChannel
 * @param {ActionParam.PrimitiveType<"double">} engagementScore
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastContactTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} memberAlias
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMemberEngagement extends ActionDefinition<registerMemberEngagement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMemberEngagement';
    description: 'Creates a new member engagement record for a contact event, logging the channel and initial interaction details.';
    displayName: 'Register Member Engagement';
    modifiedEntities: {
      MemberEngagementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMemberEngagement.ParamsDefinition;
    rid: 'ri.action.register-member-engagement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-member-engagement';

    signatures: registerMemberEngagement.Signatures;
  };
  apiName: 'registerMemberEngagement';
  type: 'action';
  unsanitizedApiName: 'register-member-engagement';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMemberEngagement: registerMemberEngagement = {
  apiName: 'registerMemberEngagement',
  type: 'action',
  unsanitizedApiName: 'register-member-engagement',
  osdkMetadata: $osdkMetadata,
};
