import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordTestResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualResult: {
      displayName: 'ActualResult';
      multiplicity: false;
      nullable: true;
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
    expectedOutcome: {
      displayName: 'ExpectedOutcome';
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
    methodologyDescription: {
      displayName: 'MethodologyDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    protocolName: {
      displayName: 'ProtocolName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resultPass: {
      displayName: 'ResultPass';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    testDate: {
      displayName: 'TestDate';
      multiplicity: false;
      nullable: true;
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
   * Record the actual result of a test protocol execution and evaluate pass/fail against expected outcomes.
   */
  export interface Params {
    readonly actualResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedOutcome: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly methodologyDescription: ActionParam.PrimitiveType<'string'>;

    readonly protocolName: ActionParam.PrimitiveType<'string'>;

    readonly resultPass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly testDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the actual result of a test protocol execution and evaluate pass/fail against expected outcomes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordTestResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordTestResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the actual result of a test protocol execution and evaluate pass/fail against expected outcomes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actualResult]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} expectedOutcome
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} methodologyDescription
 * @param {ActionParam.PrimitiveType<"string">} protocolName
 * @param {ActionParam.PrimitiveType<"boolean">} [resultPass]
 * @param {ActionParam.PrimitiveType<"timestamp">} [testDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordTestResult extends ActionDefinition<recordTestResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordTestResult';
    description: 'Record the actual result of a test protocol execution and evaluate pass/fail against expected outcomes.';
    displayName: 'Record Test Result';
    modifiedEntities: {
      TestProtocol: {
        created: true;
        modified: false;
      };
    };
    parameters: recordTestResult.ParamsDefinition;
    rid: 'ri.action.record-test-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-test-result';

    signatures: recordTestResult.Signatures;
  };
  apiName: 'recordTestResult';
  type: 'action';
  unsanitizedApiName: 'record-test-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordTestResult: recordTestResult = {
  apiName: 'recordTestResult',
  type: 'action',
  unsanitizedApiName: 'record-test-result',
  osdkMetadata: $osdkMetadata,
};
