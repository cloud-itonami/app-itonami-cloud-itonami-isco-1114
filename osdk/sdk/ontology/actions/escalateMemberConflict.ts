import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateMemberConflict {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conflictCategory: {
      displayName: 'ConflictCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    escalatedAt: {
      displayName: 'EscalatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    escalatedToOfficial: {
      displayName: 'EscalatedToOfficial';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Creates an escalation record for a member conflict, flagging it for human official review and explicitly preventing automated resolution.
   */
  export interface Params {
    readonly conflictCategory: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly escalatedToOfficial: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an escalation record for a member conflict, flagging it for human official review and explicitly preventing automated resolution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateMemberConflict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateMemberConflict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an escalation record for a member conflict, flagging it for human official review and explicitly preventing automated resolution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} conflictCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [escalatedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} escalatedToOfficial
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateMemberConflict extends ActionDefinition<escalateMemberConflict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateMemberConflict';
    description: 'Creates an escalation record for a member conflict, flagging it for human official review and explicitly preventing automated resolution.';
    displayName: 'Escalate Member Conflict';
    modifiedEntities: {
      MemberConflictEscalation: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateMemberConflict.ParamsDefinition;
    rid: 'ri.action.escalate-member-conflict';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-member-conflict';

    signatures: escalateMemberConflict.Signatures;
  };
  apiName: 'escalateMemberConflict';
  type: 'action';
  unsanitizedApiName: 'escalate-member-conflict';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateMemberConflict: escalateMemberConflict = {
  apiName: 'escalateMemberConflict',
  type: 'action',
  unsanitizedApiName: 'escalate-member-conflict',
  osdkMetadata: $osdkMetadata,
};
