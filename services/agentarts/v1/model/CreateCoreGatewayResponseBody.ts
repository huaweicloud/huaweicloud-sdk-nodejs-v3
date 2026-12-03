import { CoreGatewayLogDeliveryConfiguration } from './CoreGatewayLogDeliveryConfiguration';
import { CoreGatewayOutboundNetworkConfiguration } from './CoreGatewayOutboundNetworkConfiguration';
import { CoreGatewayPolicyEngineConfiguration } from './CoreGatewayPolicyEngineConfiguration';
import { CoreGatewayProtocolConfiguration } from './CoreGatewayProtocolConfiguration';
import { CoreGatewayTag } from './CoreGatewayTag';
import { CoreGatewayWorkloadIdentity } from './CoreGatewayWorkloadIdentity';


export class CreateCoreGatewayResponseBody {
    private 'gateway_id'?: string;
    public name?: string;
    public description?: string;
    public status?: CreateCoreGatewayResponseBodyStatusEnum | string;
    private 'protocol_type'?: CreateCoreGatewayResponseBodyProtocolTypeEnum | string;
    private 'protocol_configuration'?: CoreGatewayProtocolConfiguration;
    private 'authorizer_type'?: CreateCoreGatewayResponseBodyAuthorizerTypeEnum | string;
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
        this['gateway_id'] = gatewayId;
        this['name'] = name;
        this['status'] = status;
        this['protocol_type'] = protocolType;
        this['authorizer_type'] = authorizerType;
        this['agency_name'] = agencyName;
        this['created_at'] = createdAt;
    }
    public withGatewayId(gatewayId: string): CreateCoreGatewayResponseBody {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withName(name: string): CreateCoreGatewayResponseBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateCoreGatewayResponseBody {
        this['description'] = description;
        return this;
    }
    public withStatus(status: CreateCoreGatewayResponseBodyStatusEnum | string): CreateCoreGatewayResponseBody {
        this['status'] = status;
        return this;
    }
    public withProtocolType(protocolType: CreateCoreGatewayResponseBodyProtocolTypeEnum | string): CreateCoreGatewayResponseBody {
        this['protocol_type'] = protocolType;
        return this;
    }
    public set protocolType(protocolType: CreateCoreGatewayResponseBodyProtocolTypeEnum | string  | undefined) {
        this['protocol_type'] = protocolType;
    }
    public get protocolType(): CreateCoreGatewayResponseBodyProtocolTypeEnum | string | undefined {
        return this['protocol_type'];
    }
    public withProtocolConfiguration(protocolConfiguration: CoreGatewayProtocolConfiguration): CreateCoreGatewayResponseBody {
        this['protocol_configuration'] = protocolConfiguration;
        return this;
    }
    public set protocolConfiguration(protocolConfiguration: CoreGatewayProtocolConfiguration  | undefined) {
        this['protocol_configuration'] = protocolConfiguration;
    }
    public get protocolConfiguration(): CoreGatewayProtocolConfiguration | undefined {
        return this['protocol_configuration'];
    }
    public withAuthorizerType(authorizerType: CreateCoreGatewayResponseBodyAuthorizerTypeEnum | string): CreateCoreGatewayResponseBody {
        this['authorizer_type'] = authorizerType;
        return this;
    }
    public set authorizerType(authorizerType: CreateCoreGatewayResponseBodyAuthorizerTypeEnum | string  | undefined) {
        this['authorizer_type'] = authorizerType;
    }
    public get authorizerType(): CreateCoreGatewayResponseBodyAuthorizerTypeEnum | string | undefined {
        return this['authorizer_type'];
    }
    public withAgencyName(agencyName: string): CreateCoreGatewayResponseBody {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withEndpointUrl(endpointUrl: string): CreateCoreGatewayResponseBody {
        this['endpoint_url'] = endpointUrl;
        return this;
    }
    public set endpointUrl(endpointUrl: string  | undefined) {
        this['endpoint_url'] = endpointUrl;
    }
    public get endpointUrl(): string | undefined {
        return this['endpoint_url'];
    }
    public withEndpointUrls(endpointUrls: Array<string>): CreateCoreGatewayResponseBody {
        this['endpoint_urls'] = endpointUrls;
        return this;
    }
    public set endpointUrls(endpointUrls: Array<string>  | undefined) {
        this['endpoint_urls'] = endpointUrls;
    }
    public get endpointUrls(): Array<string> | undefined {
        return this['endpoint_urls'];
    }
    public withLogDeliveryConfiguration(logDeliveryConfiguration: CoreGatewayLogDeliveryConfiguration): CreateCoreGatewayResponseBody {
        this['log_delivery_configuration'] = logDeliveryConfiguration;
        return this;
    }
    public set logDeliveryConfiguration(logDeliveryConfiguration: CoreGatewayLogDeliveryConfiguration  | undefined) {
        this['log_delivery_configuration'] = logDeliveryConfiguration;
    }
    public get logDeliveryConfiguration(): CoreGatewayLogDeliveryConfiguration | undefined {
        return this['log_delivery_configuration'];
    }
    public withWorkloadIdentity(workloadIdentity: CoreGatewayWorkloadIdentity): CreateCoreGatewayResponseBody {
        this['workload_identity'] = workloadIdentity;
        return this;
    }
    public set workloadIdentity(workloadIdentity: CoreGatewayWorkloadIdentity  | undefined) {
        this['workload_identity'] = workloadIdentity;
    }
    public get workloadIdentity(): CoreGatewayWorkloadIdentity | undefined {
        return this['workload_identity'];
    }
    public withAgentGatewayId(agentGatewayId: string): CreateCoreGatewayResponseBody {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withOutboundNetworkConfiguration(outboundNetworkConfiguration: CoreGatewayOutboundNetworkConfiguration): CreateCoreGatewayResponseBody {
        this['outbound_network_configuration'] = outboundNetworkConfiguration;
        return this;
    }
    public set outboundNetworkConfiguration(outboundNetworkConfiguration: CoreGatewayOutboundNetworkConfiguration  | undefined) {
        this['outbound_network_configuration'] = outboundNetworkConfiguration;
    }
    public get outboundNetworkConfiguration(): CoreGatewayOutboundNetworkConfiguration | undefined {
        return this['outbound_network_configuration'];
    }
    public withIsCheckPermission(isCheckPermission: boolean): CreateCoreGatewayResponseBody {
        this['is_check_permission'] = isCheckPermission;
        return this;
    }
    public set isCheckPermission(isCheckPermission: boolean  | undefined) {
        this['is_check_permission'] = isCheckPermission;
    }
    public get isCheckPermission(): boolean | undefined {
        return this['is_check_permission'];
    }
    public withTags(tags: Array<CoreGatewayTag>): CreateCoreGatewayResponseBody {
        this['tags'] = tags;
        return this;
    }
    public withPolicyEngineConfiguration(policyEngineConfiguration: CoreGatewayPolicyEngineConfiguration): CreateCoreGatewayResponseBody {
        this['policy_engine_configuration'] = policyEngineConfiguration;
        return this;
    }
    public set policyEngineConfiguration(policyEngineConfiguration: CoreGatewayPolicyEngineConfiguration  | undefined) {
        this['policy_engine_configuration'] = policyEngineConfiguration;
    }
    public get policyEngineConfiguration(): CoreGatewayPolicyEngineConfiguration | undefined {
        return this['policy_engine_configuration'];
    }
    public withCreatedAt(createdAt: Date): CreateCoreGatewayResponseBody {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CreateCoreGatewayResponseBody {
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
export enum CreateCoreGatewayResponseBodyStatusEnum {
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
export enum CreateCoreGatewayResponseBodyProtocolTypeEnum {
    MCP = 'mcp'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateCoreGatewayResponseBodyAuthorizerTypeEnum {
    CUSTOM_JWT = 'custom_jwt',
    IAM = 'iam',
    API_KEY = 'api_key'
}
