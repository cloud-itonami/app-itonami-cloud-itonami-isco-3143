import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace raiseRiskFlag {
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
    escalationRequired: {
      displayName: 'EscalationRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flaggedDate: {
      displayName: 'FlaggedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mitigationProposed: {
      displayName: 'MitigationProposed';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riskCategory: {
      displayName: 'RiskCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskDescription: {
      displayName: 'RiskDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskSeverity: {
      displayName: 'RiskSeverity';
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
   * Raise a risk flag for pest, disease, wildfire, or other hazards on a forest stand, with mandatory escalation for critical risks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flaggedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mitigationProposed?: ActionParam.PrimitiveType<'string'> | null;

    readonly riskCategory: ActionParam.PrimitiveType<'string'>;

    readonly riskDescription: ActionParam.PrimitiveType<'string'>;

    readonly riskSeverity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Raise a risk flag for pest, disease, wildfire, or other hazards on a forest stand, with mandatory escalation for critical risks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: raiseRiskFlag.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<raiseRiskFlag.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Raise a risk flag for pest, disease, wildfire, or other hazards on a forest stand, with mandatory escalation for critical risks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [escalationRequired]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [flaggedDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [mitigationProposed]
 * @param {ActionParam.PrimitiveType<"string">} riskCategory
 * @param {ActionParam.PrimitiveType<"string">} riskDescription
 * @param {ActionParam.PrimitiveType<"string">} riskSeverity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface raiseRiskFlag extends ActionDefinition<raiseRiskFlag.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'raiseRiskFlag';
    description: 'Raise a risk flag for pest, disease, wildfire, or other hazards on a forest stand, with mandatory escalation for critical risks.';
    displayName: 'Raise Risk Flag';
    modifiedEntities: {
      RiskFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: raiseRiskFlag.ParamsDefinition;
    rid: 'ri.action.raise-risk-flag';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'raise-risk-flag';

    signatures: raiseRiskFlag.Signatures;
  };
  apiName: 'raiseRiskFlag';
  type: 'action';
  unsanitizedApiName: 'raise-risk-flag';
  osdkMetadata: typeof $osdkMetadata;
}

export const raiseRiskFlag: raiseRiskFlag = {
  apiName: 'raiseRiskFlag',
  type: 'action',
  unsanitizedApiName: 'raise-risk-flag',
  osdkMetadata: $osdkMetadata,
};
