import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitFieldAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    assessmentType: {
      displayName: 'AssessmentType';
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
    governorApprovalRequired: {
      displayName: 'GovernorApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationNotes: {
      displayName: 'ObservationNotes';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposalStatus: {
      displayName: 'ProposalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recommendationSummary: {
      displayName: 'RecommendationSummary';
      multiplicity: false;
      nullable: true;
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
   * Submit a proposed field assessment for a forest stand, routed through the governor for approval gating.
   */
  export interface Params {
    readonly assessmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly assessmentType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationNotes: ActionParam.PrimitiveType<'string'>;

    readonly proposalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly recommendationSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a proposed field assessment for a forest stand, routed through the governor for approval gating.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitFieldAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitFieldAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a proposed field assessment for a forest stand, routed through the governor for approval gating.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentDate
 * @param {ActionParam.PrimitiveType<"string">} assessmentType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApprovalRequired]
 * @param {ActionParam.PrimitiveType<"string">} observationNotes
 * @param {ActionParam.PrimitiveType<"string">} [proposalStatus]
 * @param {ActionParam.PrimitiveType<"string">} [recommendationSummary]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitFieldAssessment extends ActionDefinition<submitFieldAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitFieldAssessment';
    description: 'Submit a proposed field assessment for a forest stand, routed through the governor for approval gating.';
    displayName: 'Submit Field Assessment';
    modifiedEntities: {
      FieldAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: submitFieldAssessment.ParamsDefinition;
    rid: 'ri.action.submit-field-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-field-assessment';

    signatures: submitFieldAssessment.Signatures;
  };
  apiName: 'submitFieldAssessment';
  type: 'action';
  unsanitizedApiName: 'submit-field-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitFieldAssessment: submitFieldAssessment = {
  apiName: 'submitFieldAssessment',
  type: 'action',
  unsanitizedApiName: 'submit-field-assessment',
  osdkMetadata: $osdkMetadata,
};
