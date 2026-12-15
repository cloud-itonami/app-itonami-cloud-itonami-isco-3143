import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleSiteVisit {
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
    humanSignOffRequired: {
      displayName: 'HumanSignOffRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requiredPersonnel: {
      displayName: 'RequiredPersonnel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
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
    visitNotes: {
      displayName: 'VisitNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    visitPurpose: {
      displayName: 'VisitPurpose';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    visitStatus: {
      displayName: 'VisitStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Propose a scheduled site visit to a forest stand, requiring human sign-off for critical visits.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanSignOffRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requiredPersonnel: ActionParam.PrimitiveType<'integer'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visitNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly visitPurpose: ActionParam.PrimitiveType<'string'>;

    readonly visitStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a scheduled site visit to a forest stand, requiring human sign-off for critical visits.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleSiteVisit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleSiteVisit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose a scheduled site visit to a forest stand, requiring human sign-off for critical visits.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [humanSignOffRequired]
 * @param {ActionParam.PrimitiveType<"integer">} requiredPersonnel
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [visitNotes]
 * @param {ActionParam.PrimitiveType<"string">} visitPurpose
 * @param {ActionParam.PrimitiveType<"string">} [visitStatus]
 */
export interface scheduleSiteVisit extends ActionDefinition<scheduleSiteVisit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleSiteVisit';
    description: 'Propose a scheduled site visit to a forest stand, requiring human sign-off for critical visits.';
    displayName: 'Schedule Site Visit';
    modifiedEntities: {
      ScheduledSiteVisit: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleSiteVisit.ParamsDefinition;
    rid: 'ri.action.schedule-site-visit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-site-visit';

    signatures: scheduleSiteVisit.Signatures;
  };
  apiName: 'scheduleSiteVisit';
  type: 'action';
  unsanitizedApiName: 'schedule-site-visit';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleSiteVisit: scheduleSiteVisit = {
  apiName: 'scheduleSiteVisit',
  type: 'action',
  unsanitizedApiName: 'schedule-site-visit',
  osdkMetadata: $osdkMetadata,
};
