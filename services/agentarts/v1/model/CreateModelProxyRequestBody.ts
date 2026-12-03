import { CoreGatewayTagForRequest } from './CoreGatewayTagForRequest';
import { CoreModelProxyAuthorizerConfiguration } from './CoreModelProxyAuthorizerConfiguration';


export class CreateModelProxyRequestBody {
    private 'custom_model_provider_id'?: string;
    public name?: string;
    public description?: string;
    private 'inbound_authorizer_type'?: CreateModelProxyRequestBodyInboundAuthorizerTypeEnum | string;
    private 'inbound_authorizer_configuration'?: CoreModelProxyAuthorizerConfiguration;
    private 'agent_gateway_id'?: string;
    private 'agency_name'?: string;
    public tags?: Array<CoreGatewayTagForRequest>;
    public constructor(customModelProviderId?: string, name?: string, inboundAuthorizerType?: string, agencyName?: string) { 
        this['custom_model_provider_id'] = customModelProviderId;
        this['name'] = name;
        this['inbound_authorizer_type'] = inboundAuthorizerType;
        this['agency_name'] = agencyName;
    }
    public withCustomModelProviderId(customModelProviderId: string): CreateModelProxyRequestBody {
        this['custom_model_provider_id'] = customModelProviderId;
        return this;
    }
    public set customModelProviderId(customModelProviderId: string  | undefined) {
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public get customModelProviderId(): string | undefined {
        return this['custom_model_provider_id'];
    }
    public withName(name: string): CreateModelProxyRequestBody {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateModelProxyRequestBody {
        this['description'] = description;
        return this;
    }
    public withInboundAuthorizerType(inboundAuthorizerType: CreateModelProxyRequestBodyInboundAuthorizerTypeEnum | string): CreateModelProxyRequestBody {
        this['inbound_authorizer_type'] = inboundAuthorizerType;
        return this;
    }
    public set inboundAuthorizerType(inboundAuthorizerType: CreateModelProxyRequestBodyInboundAuthorizerTypeEnum | string  | undefined) {
        this['inbound_authorizer_type'] = inboundAuthorizerType;
    }
    public get inboundAuthorizerType(): CreateModelProxyRequestBodyInboundAuthorizerTypeEnum | string | undefined {
        return this['inbound_authorizer_type'];
    }
    public withInboundAuthorizerConfiguration(inboundAuthorizerConfiguration: CoreModelProxyAuthorizerConfiguration): CreateModelProxyRequestBody {
        this['inbound_authorizer_configuration'] = inboundAuthorizerConfiguration;
        return this;
    }
    public set inboundAuthorizerConfiguration(inboundAuthorizerConfiguration: CoreModelProxyAuthorizerConfiguration  | undefined) {
        this['inbound_authorizer_configuration'] = inboundAuthorizerConfiguration;
    }
    public get inboundAuthorizerConfiguration(): CoreModelProxyAuthorizerConfiguration | undefined {
        return this['inbound_authorizer_configuration'];
    }
    public withAgentGatewayId(agentGatewayId: string): CreateModelProxyRequestBody {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withAgencyName(agencyName: string): CreateModelProxyRequestBody {
        this['agency_name'] = agencyName;
        return this;
    }
    public set agencyName(agencyName: string  | undefined) {
        this['agency_name'] = agencyName;
    }
    public get agencyName(): string | undefined {
        return this['agency_name'];
    }
    public withTags(tags: Array<CoreGatewayTagForRequest>): CreateModelProxyRequestBody {
        this['tags'] = tags;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateModelProxyRequestBodyInboundAuthorizerTypeEnum {
    IAM = 'iam',
    API_KEY = 'api_key'
}
