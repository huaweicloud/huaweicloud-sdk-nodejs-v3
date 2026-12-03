import { CoreToolBasic } from './CoreToolBasic';
import { CoreToolsObservability } from './CoreToolsObservability';
import { CoreToolsTag } from './CoreToolsTag';
import { CoreToolsWorkloadIdentity } from './CoreToolsWorkloadIdentity';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateCoreCodeInterpreterResponse extends SdkResponse {
    public id?: string;
    public name?: string;
    public description?: string;
    private 'is_check_permission'?: boolean;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    private 'execution_agency_name'?: string;
    private 'agent_gateway_id'?: string;
    private 'workload_identity'?: CoreToolsWorkloadIdentity;
    private 'access_endpoint'?: string;
    public observability?: CoreToolsObservability;
    public tags?: Array<CoreToolsTag>;
    public status?: string;
    private 'updated_by'?: string;
    public constructor() { 
        super();
    }
    public withId(id: string): UpdateCoreCodeInterpreterResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): UpdateCoreCodeInterpreterResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): UpdateCoreCodeInterpreterResponse {
        this['description'] = description;
        return this;
    }
    public withIsCheckPermission(isCheckPermission: boolean): UpdateCoreCodeInterpreterResponse {
        this['is_check_permission'] = isCheckPermission;
        return this;
    }
    public set isCheckPermission(isCheckPermission: boolean  | undefined) {
        this['is_check_permission'] = isCheckPermission;
    }
    public get isCheckPermission(): boolean | undefined {
        return this['is_check_permission'];
    }
    public withCreatedAt(createdAt: Date): UpdateCoreCodeInterpreterResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): UpdateCoreCodeInterpreterResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withExecutionAgencyName(executionAgencyName: string): UpdateCoreCodeInterpreterResponse {
        this['execution_agency_name'] = executionAgencyName;
        return this;
    }
    public set executionAgencyName(executionAgencyName: string  | undefined) {
        this['execution_agency_name'] = executionAgencyName;
    }
    public get executionAgencyName(): string | undefined {
        return this['execution_agency_name'];
    }
    public withAgentGatewayId(agentGatewayId: string): UpdateCoreCodeInterpreterResponse {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withWorkloadIdentity(workloadIdentity: CoreToolsWorkloadIdentity): UpdateCoreCodeInterpreterResponse {
        this['workload_identity'] = workloadIdentity;
        return this;
    }
    public set workloadIdentity(workloadIdentity: CoreToolsWorkloadIdentity  | undefined) {
        this['workload_identity'] = workloadIdentity;
    }
    public get workloadIdentity(): CoreToolsWorkloadIdentity | undefined {
        return this['workload_identity'];
    }
    public withAccessEndpoint(accessEndpoint: string): UpdateCoreCodeInterpreterResponse {
        this['access_endpoint'] = accessEndpoint;
        return this;
    }
    public set accessEndpoint(accessEndpoint: string  | undefined) {
        this['access_endpoint'] = accessEndpoint;
    }
    public get accessEndpoint(): string | undefined {
        return this['access_endpoint'];
    }
    public withObservability(observability: CoreToolsObservability): UpdateCoreCodeInterpreterResponse {
        this['observability'] = observability;
        return this;
    }
    public withTags(tags: Array<CoreToolsTag>): UpdateCoreCodeInterpreterResponse {
        this['tags'] = tags;
        return this;
    }
    public withStatus(status: string): UpdateCoreCodeInterpreterResponse {
        this['status'] = status;
        return this;
    }
    public withUpdatedBy(updatedBy: string): UpdateCoreCodeInterpreterResponse {
        this['updated_by'] = updatedBy;
        return this;
    }
    public set updatedBy(updatedBy: string  | undefined) {
        this['updated_by'] = updatedBy;
    }
    public get updatedBy(): string | undefined {
        return this['updated_by'];
    }
}