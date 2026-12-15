import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OfficialOffice } from './OfficialOffice.js';
import type { MemberConflictEscalation } from './MemberConflictEscalation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MemberEngagementRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'engagementChannel'
    | 'engagementScore'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastContactTimestamp'
    | 'memberAlias'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly conflictEscalations: MemberConflictEscalation.ObjectSet;
    readonly office: $SingleLinkAccessor<OfficialOffice>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngagementChannel'
     */
    readonly engagementChannel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngagementScore'
     */
    readonly engagementScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastContactTimestamp'
     */
    readonly lastContactTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberAlias'
     */
    readonly memberAlias: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MemberEngagementRecord, MemberEngagementRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MemberEngagementRecord.Props = keyof MemberEngagementRecord.Props,
  > = $Osdk.Instance<MemberEngagementRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MemberEngagementRecord.Props = keyof MemberEngagementRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MemberEngagementRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MemberEngagementRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MemberEngagementRecord.ObjectSet;
    props: MemberEngagementRecord.Props;
    linksType: MemberEngagementRecord.Links;
    strictProps: MemberEngagementRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MemberEngagementRecord';
    description: 'Tracks individual member interactions, correspondence, and engagement activities managed by the support actor.';
    displayName: 'Member Engagement Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      conflictEscalations: $ObjectMetadata.Link<MemberConflictEscalation, true>;
      office: $ObjectMetadata.Link<OfficialOffice, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngagementChannel'
       */
      engagementChannel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngagementScore'
       */
      engagementScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastContactTimestamp'
       */
      lastContactTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberAlias'
       */
      memberAlias: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MemberEngagementRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MemberEngagementRecord = {
  type: 'object',
  apiName: 'MemberEngagementRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MemberEngagementRecord',
  },
} satisfies MemberEngagementRecord & { internalDoNotUseMetadata: { rid: string } } as MemberEngagementRecord;
