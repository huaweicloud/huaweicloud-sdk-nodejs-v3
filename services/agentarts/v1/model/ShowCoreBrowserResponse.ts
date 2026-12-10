import { CoreToolBasic } from './CoreToolBasic';
import { CoreToolsObservability } from './CoreToolsObservability';
import { CoreToolsTag } from './CoreToolsTag';
import { CoreToolsVpcConfig } from './CoreToolsVpcConfig';
import { CoreToolsWorkloadIdentity } from './CoreToolsWorkloadIdentity';
import { RootCaCertificate } from './RootCaCertificate';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class ShowCoreBrowserResponse extends SdkResponse {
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
    private 'auth_type'?: ShowCoreBrowserResponseAuthTypeEnum | string;
    private 'api_key_name'?: string;
    private 'network_config'?: CoreToolsVpcConfig;
    private 'root_ca_certificates'?: Array<RootCaCertificate>;
    public constructor() { 
        super();
    }
    public withId(id: string): ShowCoreBrowserResponse {
        this['id'] = id;
        return this;
    }
    public withName(name: string): ShowCoreBrowserResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): ShowCoreBrowserResponse {
        this['description'] = description;
        return this;
    }
    public withIsCheckPermission(isCheckPermission: boolean): ShowCoreBrowserResponse {
        this['is_check_permission'] = isCheckPermission;
        return this;
    }
    public set isCheckPermission(isCheckPermission: boolean  | undefined) {
        this['is_check_permission'] = isCheckPermission;
    }
    public get isCheckPermission(): boolean | undefined {
        return this['is_check_permission'];
    }
    public withCreatedAt(createdAt: Date): ShowCoreBrowserResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): ShowCoreBrowserResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withExecutionAgencyName(executionAgencyName: string): ShowCoreBrowserResponse {
        this['execution_agency_name'] = executionAgencyName;
        return this;
    }
    public set executionAgencyName(executionAgencyName: string  | undefined) {
        this['execution_agency_name'] = executionAgencyName;
    }
    public get executionAgencyName(): string | undefined {
        return this['execution_agency_name'];
    }
    public withAgentGatewayId(agentGatewayId: string): ShowCoreBrowserResponse {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withWorkloadIdentity(workloadIdentity: CoreToolsWorkloadIdentity): ShowCoreBrowserResponse {
        this['workload_identity'] = workloadIdentity;
        return this;
    }
    public set workloadIdentity(workloadIdentity: CoreToolsWorkloadIdentity  | undefined) {
        this['workload_identity'] = workloadIdentity;
    }
    public get workloadIdentity(): CoreToolsWorkloadIdentity | undefined {
        return this['workload_identity'];
    }
    public withAccessEndpoint(accessEndpoint: string): ShowCoreBrowserResponse {
        this['access_endpoint'] = accessEndpoint;
        return this;
    }
    public set accessEndpoint(accessEndpoint: string  | undefined) {
        this['access_endpoint'] = accessEndpoint;
    }
    public get accessEndpoint(): string | undefined {
        return this['access_endpoint'];
    }
    public withObservability(observability: CoreToolsObservability): ShowCoreBrowserResponse {
        this['observability'] = observability;
        return this;
    }
    public withTags(tags: Array<CoreToolsTag>): ShowCoreBrowserResponse {
        this['tags'] = tags;
        return this;
    }
    public withStatus(status: string): ShowCoreBrowserResponse {
        this['status'] = status;
        return this;
    }
    public withAuthType(authType: ShowCoreBrowserResponseAuthTypeEnum | string): ShowCoreBrowserResponse {
        this['auth_type'] = authType;
        return this;
    }
    public set authType(authType: ShowCoreBrowserResponseAuthTypeEnum | string  | undefined) {
        this['auth_type'] = authType;
    }
    public get authType(): ShowCoreBrowserResponseAuthTypeEnum | string | undefined {
        return this['auth_type'];
    }
    public withApiKeyName(apiKeyName: string): ShowCoreBrowserResponse {
        this['api_key_name'] = apiKeyName;
        return this;
    }
    public set apiKeyName(apiKeyName: string  | undefined) {
        this['api_key_name'] = apiKeyName;
    }
    public get apiKeyName(): string | undefined {
        return this['api_key_name'];
    }
    public withNetworkConfig(networkConfig: CoreToolsVpcConfig): ShowCoreBrowserResponse {
        this['network_config'] = networkConfig;
        return this;
    }
    public set networkConfig(networkConfig: CoreToolsVpcConfig  | undefined) {
        this['network_config'] = networkConfig;
    }
    public get networkConfig(): CoreToolsVpcConfig | undefined {
        return this['network_config'];
    }
    public withRootCaCertificates(rootCaCertificates: Array<RootCaCertificate>): ShowCoreBrowserResponse {
        this['root_ca_certificates'] = rootCaCertificates;
        return this;
    }
    public set rootCaCertificates(rootCaCertificates: Array<RootCaCertificate>  | undefined) {
        this['root_ca_certificates'] = rootCaCertificates;
    }
    public get rootCaCertificates(): Array<RootCaCertificate> | undefined {
        return this['root_ca_certificates'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowCoreBrowserResponseAuthTypeEnum {
    API_KEY = 'API_KEY',
    IAM = 'IAM'
}
