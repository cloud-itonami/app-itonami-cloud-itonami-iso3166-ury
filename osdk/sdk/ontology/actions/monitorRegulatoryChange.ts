import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace monitorRegulatoryChange {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    changeDescription: {
      displayName: 'ChangeDescription';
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
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    impactSeverity: {
      displayName: 'ImpactSeverity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isMonitored: {
      displayName: 'IsMonitored';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Records a new or updated regulatory change and flags it for governor review.
   */
  export interface Params {
    readonly changeDescription: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly impactSeverity: ActionParam.PrimitiveType<'integer'>;

    readonly isMonitored?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new or updated regulatory change and flags it for governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: monitorRegulatoryChange.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<monitorRegulatoryChange.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new or updated regulatory change and flags it for governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} changeDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} impactSeverity
 * @param {ActionParam.PrimitiveType<"boolean">} [isMonitored]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface monitorRegulatoryChange extends ActionDefinition<monitorRegulatoryChange.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'monitorRegulatoryChange';
    description: 'Records a new or updated regulatory change and flags it for governor review.';
    displayName: 'Monitor Regulatory Change';
    modifiedEntities: {
      RegulatoryChange: {
        created: true;
        modified: false;
      };
    };
    parameters: monitorRegulatoryChange.ParamsDefinition;
    rid: 'ri.action.monitor-regulatory-change';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'monitor-regulatory-change';

    signatures: monitorRegulatoryChange.Signatures;
  };
  apiName: 'monitorRegulatoryChange';
  type: 'action';
  unsanitizedApiName: 'monitor-regulatory-change';
  osdkMetadata: typeof $osdkMetadata;
}

export const monitorRegulatoryChange: monitorRegulatoryChange = {
  apiName: 'monitorRegulatoryChange',
  type: 'action',
  unsanitizedApiName: 'monitor-regulatory-change',
  osdkMetadata: $osdkMetadata,
};
