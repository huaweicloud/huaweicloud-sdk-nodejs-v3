import { CoreGatewayLogDeliveryConfiguration } from './CoreGatewayLogDeliveryConfiguration';
import { CoreGatewayOutboundNetworkConfiguration } from './CoreGatewayOutboundNetworkConfiguration';
import { CoreGatewayPolicyEngineConfiguration } from './CoreGatewayPolicyEngineConfiguration';
import { CoreGatewayProtocolConfiguration } from './CoreGatewayProtocolConfiguration';
import { CoreGatewayTag } from './CoreGatewayTag';
import { CoreGatewayWorkloadIdentity } from './CoreGatewayWorkloadIdentity';
import { CreateCoreGatewayResponseBody } from './CreateCoreGatewayResponseBody';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class UpdateCoreGatewayResponse extends SdkResponse {
    private 'gateway_id'?: string;
    public name?: string;
    public description?: string;
    public status?: UpdateCoreGatewayResponseStatusEnum | string;
    private 'protocol_type'?: UpdateCoreGatewayResponseProtocolTypeEnum | string;
    private 'protocol_configuration'?: CoreGatewayProtocolConfiguration;
    private 'authorizer_type'?: UpdateCoreGatewayResponseAuthorizerTypeEnum | string;
    private 'agency_name'?: string;
    private 'endpoint_url'?: string;
    private 'endpoint_urls'?: Array<string>;
    private 'log_delivery_configuration'?: CoreGatewayLogDeliveryConfiguration;
    private 'workload_identity'?: CoreGatewayWorkloadIdentity;
    private 'agent_gateway_id'?: string;
    private 'outbound_network_configuration'?: CoreGatewayOutboundNetworkConfiguration;
    private 'is_check_permission'?: boolean;
    public tags?: Array<CoreGatewayTag>;
    private 'policy_engine_configuration'?: CoreGatewayPolicyEngineConfiguration;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor(gatewayId?: string, name?: string, status?: string, protocolType?: string, authorizerType?: string, agencyName?: string, createdAt?: Date) { 
        super();
        this['gateway_id'] = gatewayId;
        this['name'] = name;
        this['status'] = status;
        this['protocol_type'] = protocolType;
        this['authorizer_type'] = authorizerType;
        this['agency_name'] = agencyName;
        this['created_at'] = createdAt;
    }
    public withGatewayId(gatewayId: string): UpdateCoreGatewayResponse {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withName(name: string): UpdateCoreGatewayResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): UpdateCoreGatewayResponse {
        this['description'] = description;
        return this;
    }
    public withStatus(status: UpdateCoreGatewayResponseStatusEnum | string): UpdateCoreGatewayResponse {
        this['status'] = status;
        return this;
    }
    public withProtocolType(protocolType: UpdateCoreGatewayResponseProtocolTypeEnum | string): UpdateCoreGatewayResponse {
        this['protocol_type'] = protocolType;
        return this;
    }
    public set protocolType(protocolType: UpdateCoreGatewayResponseProtocolTypeEnum | string  | undefined) {
        this['protocol_type'] = protocolType;
    }
    public get protocolType(): UpdateCoreGatewayResponseProtocolTypeEnum | string | undefined {
        return this['protocol_type'];
    }
    public withProtocolConfiguration(protocolConfiguration: CoreGatewayProtocolConfiguration): UpdateCoreGatewayResponse {
        this['protocol_configuration'] = protocolConfiguration;
        return this;
    }
    public set protocolConfiguration(protocolConfiguration: CoreGatewayProtocolConfiguration  | undefined) {
        this['protocol_configuration'] = protocolConfiguration;
    }
    public get protocolConfiguration(): CoreGatewayProtocolConfiguration | undefined {
        return this['protocol_configuration'];
    }
    public withAuthorizerType(authorizerType: UpdateCoreGatewayResponseAuthorizerTypeEnum | string): UpdateCoreGatewayResponse {
        this['authorizer_type'] = authorizerType;
        return this;
    }
    public set authorizerType(authorizerType: UpdateCoreGatewayResponseAuthorizerTypeEnum | string  | undefined) {
        this['authorizer_type'] = authorizerType;
    }
    public get authorizerType(): UpdateCoreGatewayResponseAuthorizerTypeEnum | string | undefined {
        return this['authorizer_type'];
    }
    public withAgencyName(agencyName: string): UpdateCoreGatewayResponse {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withEndpointUrl(endpointUrl: string): UpdateCoreGatewayResponse {
        this['endpoint_url'] = endpointUrl;
        return this;
    }
    public set endpointUrl(endpointUrl: string  | undefined) {
        this['endpoint_url'] = endpointUrl;
    }
    public get endpointUrl(): string | undefined {
        return this['endpoint_url'];
    }
    public withEndpointUrls(endpointUrls: Array<string>): UpdateCoreGatewayResponse {
        this['endpoint_urls'] = endpointUrls;
        return this;
    }
    public set endpointUrls(endpointUrls: Array<string>  | undefined) {
        this['endpoint_urls'] = endpointUrls;
    }
    public get endpointUrls(): Array<string> | undefined {
        return this['endpoint_urls'];
    }
    public withLogDeliveryConfiguration(logDeliveryConfiguration: CoreGatewayLogDeliveryConfiguration): UpdateCoreGatewayResponse {
        this['log_delivery_configuration'] = logDeliveryConfiguration;
        return this;
    }
    public set logDeliveryConfiguration(logDeliveryConfiguration: CoreGatewayLogDeliveryConfiguration  | undefined) {
        this['log_delivery_configuration'] = logDeliveryConfiguration;
    }
    public get logDeliveryConfiguration(): CoreGatewayLogDeliveryConfiguration | undefined {
        return this['log_delivery_configuration'];
    }
    public withWorkloadIdentity(workloadIdentity: CoreGatewayWorkloadIdentity): UpdateCoreGatewayResponse {
        this['workload_identity'] = workloadIdentity;
        return this;
    }
    public set workloadIdentity(workloadIdentity: CoreGatewayWorkloadIdentity  | undefined) {
        this['workload_identity'] = workloadIdentity;
    }
    public get workloadIdentity(): CoreGatewayWorkloadIdentity | undefined {
        return this['workload_identity'];
    }
    public withAgentGatewayId(agentGatewayId: string): UpdateCoreGatewayResponse {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withOutboundNetworkConfiguration(outboundNetworkConfiguration: CoreGatewayOutboundNetworkConfiguration): UpdateCoreGatewayResponse {
        this['outbound_network_configuration'] = outboundNetworkConfiguration;
        return this;
    }
    public set outboundNetworkConfiguration(outboundNetworkConfiguration: CoreGatewayOutboundNetworkConfiguration  | undefined) {
        this['outbound_network_configuration'] = outboundNetworkConfiguration;
    }
    public get outboundNetworkConfiguration(): CoreGatewayOutboundNetworkConfiguration | undefined {
        return this['outbound_network_configuration'];
    }
    public withIsCheckPermission(isCheckPermission: boolean): UpdateCoreGatewayResponse {
        this['is_check_permission'] = isCheckPermission;
        return this;
    }
    public set isCheckPermission(isCheckPermission: boolean  | undefined) {
        this['is_check_permission'] = isCheckPermission;
    }
    public get isCheckPermission(): boolean | undefined {
        return this['is_check_permission'];
    }
    public withTags(tags: Array<CoreGatewayTag>): UpdateCoreGatewayResponse {
        this['tags'] = tags;
        return this;
    }
    public withPolicyEngineConfiguration(policyEngineConfiguration: CoreGatewayPolicyEngineConfiguration): UpdateCoreGatewayResponse {
        this['policy_engine_configuration'] = policyEngineConfiguration;
        return this;
    }
    public set policyEngineConfiguration(policyEngineConfiguration: CoreGatewayPolicyEngineConfiguration  | undefined) {
        this['policy_engine_configuration'] = policyEngineConfiguration;
    }
    public get policyEngineConfiguration(): CoreGatewayPolicyEngineConfiguration | undefined {
        return this['policy_engine_configuration'];
    }
    public withCreatedAt(createdAt: Date): UpdateCoreGatewayResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): UpdateCoreGatewayResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum UpdateCoreGatewayResponseStatusEnum {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    CREATING = 'creating',
    DELETING = 'deleting',
    UPDATING = 'updating',
    FAILED = 'failed'
}
/**
    * @export
    * @enum {string}
    */
export enum UpdateCoreGatewayResponseProtocolTypeEnum {
    MCP = 'mcp'
}
/**
    * @export
    * @enum {string}
    */
export enum UpdateCoreGatewayResponseAuthorizerTypeEnum {
    CUSTOM_JWT = 'custom_jwt',
    IAM = 'iam',
    API_KEY = 'api_key'
}
