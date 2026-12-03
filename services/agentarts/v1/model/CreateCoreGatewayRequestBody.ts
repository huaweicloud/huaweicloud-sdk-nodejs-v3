import { CoreGatewayAuthorizerConfiguration } from './CoreGatewayAuthorizerConfiguration';
import { CoreGatewayLogDeliveryConfigurationRequestBody } from './CoreGatewayLogDeliveryConfigurationRequestBody';
import { CoreGatewayOutboundNetworkConfiguration } from './CoreGatewayOutboundNetworkConfiguration';
import { CoreGatewayProtocolConfiguration } from './CoreGatewayProtocolConfiguration';
import { CoreGatewayTagForRequest } from './CoreGatewayTagForRequest';


export class CreateCoreGatewayRequestBody {
    public name?: string;
    public description?: string;
    private 'protocol_type'?: CreateCoreGatewayRequestBodyProtocolTypeEnum | string;
    private 'authorizer_type'?: CreateCoreGatewayRequestBodyAuthorizerTypeEnum | string;
    private 'agency_name'?: string;
    private 'authorizer_configuration'?: CoreGatewayAuthorizerConfiguration;
    private 'protocol_configuration'?: CoreGatewayProtocolConfiguration;
    private 'log_delivery_configuration'?: CoreGatewayLogDeliveryConfigurationRequestBody;
    private 'agent_gateway_id'?: string;
    private 'outbound_network_configuration'?: CoreGatewayOutboundNetworkConfiguration;
    private 'is_check_permission'?: boolean;
    public tags?: Array<CoreGatewayTagForRequest>;
    public constructor(name?: string, protocolType?: string, authorizerType?: string, agencyName?: string) { 
        this['name'] = name;
        this['protocol_type'] = protocolType;
        this['authorizer_type'] = authorizerType;
        this['agency_name'] = agencyName;
    }
    public withName(name: string): CreateCoreGatewayRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateCoreGatewayRequestBody {
        this['description'] = description;
        return this;
    }
    public withProtocolType(protocolType: CreateCoreGatewayRequestBodyProtocolTypeEnum | string): CreateCoreGatewayRequestBody {
        this['protocol_type'] = protocolType;
        return this;
    }
    public set protocolType(protocolType: CreateCoreGatewayRequestBodyProtocolTypeEnum | string  | undefined) {
        this['protocol_type'] = protocolType;
    }
    public get protocolType(): CreateCoreGatewayRequestBodyProtocolTypeEnum | string | undefined {
        return this['protocol_type'];
    }
    public withAuthorizerType(authorizerType: CreateCoreGatewayRequestBodyAuthorizerTypeEnum | string): CreateCoreGatewayRequestBody {
        this['authorizer_type'] = authorizerType;
        return this;
    }
    public set authorizerType(authorizerType: CreateCoreGatewayRequestBodyAuthorizerTypeEnum | string  | undefined) {
        this['authorizer_type'] = authorizerType;
    }
    public get authorizerType(): CreateCoreGatewayRequestBodyAuthorizerTypeEnum | string | undefined {
        return this['authorizer_type'];
    }
    public withAgencyName(agencyName: string): CreateCoreGatewayRequestBody {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withAuthorizerConfiguration(authorizerConfiguration: CoreGatewayAuthorizerConfiguration): CreateCoreGatewayRequestBody {
        this['authorizer_configuration'] = authorizerConfiguration;
        return this;
    }
    public set authorizerConfiguration(authorizerConfiguration: CoreGatewayAuthorizerConfiguration  | undefined) {
        this['authorizer_configuration'] = authorizerConfiguration;
    }
    public get authorizerConfiguration(): CoreGatewayAuthorizerConfiguration | undefined {
        return this['authorizer_configuration'];
    }
    public withProtocolConfiguration(protocolConfiguration: CoreGatewayProtocolConfiguration): CreateCoreGatewayRequestBody {
        this['protocol_configuration'] = protocolConfiguration;
        return this;
    }
    public set protocolConfiguration(protocolConfiguration: CoreGatewayProtocolConfiguration  | undefined) {
        this['protocol_configuration'] = protocolConfiguration;
    }
    public get protocolConfiguration(): CoreGatewayProtocolConfiguration | undefined {
        return this['protocol_configuration'];
    }
    public withLogDeliveryConfiguration(logDeliveryConfiguration: CoreGatewayLogDeliveryConfigurationRequestBody): CreateCoreGatewayRequestBody {
        this['log_delivery_configuration'] = logDeliveryConfiguration;
        return this;
    }
    public set logDeliveryConfiguration(logDeliveryConfiguration: CoreGatewayLogDeliveryConfigurationRequestBody  | undefined) {
        this['log_delivery_configuration'] = logDeliveryConfiguration;
    }
    public get logDeliveryConfiguration(): CoreGatewayLogDeliveryConfigurationRequestBody | undefined {
        return this['log_delivery_configuration'];
    }
    public withAgentGatewayId(agentGatewayId: string): CreateCoreGatewayRequestBody {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withOutboundNetworkConfiguration(outboundNetworkConfiguration: CoreGatewayOutboundNetworkConfiguration): CreateCoreGatewayRequestBody {
        this['outbound_network_configuration'] = outboundNetworkConfiguration;
        return this;
    }
    public set outboundNetworkConfiguration(outboundNetworkConfiguration: CoreGatewayOutboundNetworkConfiguration  | undefined) {
        this['outbound_network_configuration'] = outboundNetworkConfiguration;
    }
    public get outboundNetworkConfiguration(): CoreGatewayOutboundNetworkConfiguration | undefined {
        return this['outbound_network_configuration'];
    }
    public withIsCheckPermission(isCheckPermission: boolean): CreateCoreGatewayRequestBody {
        this['is_check_permission'] = isCheckPermission;
        return this;
    }
    public set isCheckPermission(isCheckPermission: boolean  | undefined) {
        this['is_check_permission'] = isCheckPermission;
    }
    public get isCheckPermission(): boolean | undefined {
        return this['is_check_permission'];
    }
    public withTags(tags: Array<CoreGatewayTagForRequest>): CreateCoreGatewayRequestBody {
        this['tags'] = tags;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateCoreGatewayRequestBodyProtocolTypeEnum {
    MCP = 'mcp'
}
/**
    * @export
    * @enum {string}
    */
export enum CreateCoreGatewayRequestBodyAuthorizerTypeEnum {
    CUSTOM_JWT = 'custom_jwt',
    IAM = 'iam',
    API_KEY = 'api_key'
}
