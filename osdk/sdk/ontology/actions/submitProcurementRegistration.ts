import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitProcurementRegistration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentChecklistCount: {
      displayName: 'DocumentChecklistCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    portalName: {
      displayName: 'PortalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationStatus: {
      displayName: 'RegistrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
   * Creates or updates a procurement registration record for an operator on a Uruguayan government portal.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentChecklistCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly portalName: ActionParam.PrimitiveType<'string'>;

    readonly registrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a procurement registration record for an operator on a Uruguayan government portal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitProcurementRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitProcurementRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a procurement registration record for an operator on a Uruguayan government portal.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [documentChecklistCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} portalName
 * @param {ActionParam.PrimitiveType<"string">} registrationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitProcurementRegistration extends ActionDefinition<submitProcurementRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitProcurementRegistration';
    description: 'Creates or updates a procurement registration record for an operator on a Uruguayan government portal.';
    displayName: 'Submit Procurement Registration';
    modifiedEntities: {
      ProcurementRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: submitProcurementRegistration.ParamsDefinition;
    rid: 'ri.action.submit-procurement-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-procurement-registration';

    signatures: submitProcurementRegistration.Signatures;
  };
  apiName: 'submitProcurementRegistration';
  type: 'action';
  unsanitizedApiName: 'submit-procurement-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitProcurementRegistration: submitProcurementRegistration = {
  apiName: 'submitProcurementRegistration',
  type: 'action',
  unsanitizedApiName: 'submit-procurement-registration',
  osdkMetadata: $osdkMetadata,
};
