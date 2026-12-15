import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FieldAssessment } from './FieldAssessment.js';
import type { TestProtocol } from './TestProtocol.js';
import type { RiskFlag } from './RiskFlag.js';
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

export namespace ForestStand {
  export type PropertyKeys =
    | 'createdAt'
    | 'dominantSpecies'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'geographicZone'
    | 'governanceStatus'
    | 'managementStatus'
    | 'standAgeYears'
    | 'standName'
    | 'totalAreaHectares'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessmentRecord: $SingleLinkAccessor<FieldAssessment>;
    readonly riskFlags: RiskFlag.ObjectSet;
    readonly testProtocols: TestProtocol.ObjectSet;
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
     *   display name: 'DominantSpecies'
     */
    readonly dominantSpecies: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'GeographicZone'
     */
    readonly geographicZone: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManagementStatus'
     */
    readonly managementStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StandAgeYears'
     */
    readonly standAgeYears: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StandName'
     */
    readonly standName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalAreaHectares'
     */
    readonly totalAreaHectares: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ForestStand, ForestStand.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForestStand.Props = keyof ForestStand.Props,
  > = $Osdk.Instance<ForestStand, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForestStand.Props = keyof ForestStand.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ForestStand extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ForestStand';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ForestStand.ObjectSet;
    props: ForestStand.Props;
    linksType: ForestStand.Links;
    strictProps: ForestStand.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ForestStand';
    description: 'A registered forest stand under management, with geographic, ecological, and operational attributes.';
    displayName: 'Forest Stand';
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
      assessmentRecord: $ObjectMetadata.Link<FieldAssessment, false>;
      riskFlags: $ObjectMetadata.Link<RiskFlag, true>;
      testProtocols: $ObjectMetadata.Link<TestProtocol, true>;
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
       *   display name: 'DominantSpecies'
       */
      dominantSpecies: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'GeographicZone'
       */
      geographicZone: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManagementStatus'
       */
      managementStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandAgeYears'
       */
      standAgeYears: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StandName'
       */
      standName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalAreaHectares'
       */
      totalAreaHectares: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ForestStand';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ForestStand = {
  type: 'object',
  apiName: 'ForestStand',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ForestStand',
  },
} satisfies ForestStand & { internalDoNotUseMetadata: { rid: string } } as ForestStand;
