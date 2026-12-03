import { CoreGatewayLogDeliveryConfiguration } from './CoreGatewayLogDeliveryConfiguration';
import { CoreGatewayTag } from './CoreGatewayTag';


export class ShowCustomModelProviderGatewayDetails {
    public id?: string;
    public name?: string;
    private 'endpoint_url'?: string;
    private 'inbound_authorizer_type'?: ShowCustomModelProviderGatewayDetailsInboundAuthorizerTypeEnum | string;
    private 'workload_identity_urn'?: string;
    private 'log_delivery_configuration'?: CoreGatewayLogDeliveryConfiguration;
    private 'agent_gateway_id'?: string;
    public description?: string;
    public tags?: Array<CoreGatewayTag>;
    public constructor() { 
    }
    public withId(id: string): ShowCustomModelProviderGatewayDetails {
        this['id'] = id;
        return this;
    }
    public withName(name: string): ShowCustomModelProviderGatewayDetails {
        this['name'] = name;
        return this;
    }
    public withEndpointUrl(endpointUrl: string): ShowCustomModelProviderGatewayDetails {
        this['endpoint_url'] = endpointUrl;
        return this;
    }
    public set endpointUrl(endpointUrl: string  | undefined) {
        this['endpoint_url'] = endpointUrl;
    }
    public get endpointUrl(): string | undefined {
        return this['endpoint_url'];
    }
    public withInboundAuthorizerType(inboundAuthorizerType: ShowCustomModelProviderGatewayDetailsInboundAuthorizerTypeEnum | string): ShowCustomModelProviderGatewayDetails {
        this['inbound_authorizer_type'] = inboundAuthorizerType;
        return this;
    }
    public set inboundAuthorizerType(inboundAuthorizerType: ShowCustomModelProviderGatewayDetailsInboundAuthorizerTypeEnum | string  | undefined) {
        this['inbound_authorizer_type'] = inboundAuthorizerType;
    }
    public get inboundAuthorizerType(): ShowCustomModelProviderGatewayDetailsInboundAuthorizerTypeEnum | string | undefined {
        return this['inbound_authorizer_type'];
    }
    public withWorkloadIdentityUrn(workloadIdentityUrn: string): ShowCustomModelProviderGatewayDetails {
        this['workload_identity_urn'] = workloadIdentityUrn;
        return this;
    }
    public set workloadIdentityUrn(workloadIdentityUrn: string  | undefined) {
        this['workload_identity_urn'] = workloadIdentityUrn;
    }
    public get workloadIdentityUrn(): string | undefined {
        return this['workload_identity_urn'];
    }
    public withLogDeliveryConfiguration(logDeliveryConfiguration: CoreGatewayLogDeliveryConfiguration): ShowCustomModelProviderGatewayDetails {
        this['log_delivery_configuration'] = logDeliveryConfiguration;
        return this;
    }
    public set logDeliveryConfiguration(logDeliveryConfiguration: CoreGatewayLogDeliveryConfiguration  | undefined) {
        this['log_delivery_configuration'] = logDeliveryConfiguration;
    }
    public get logDeliveryConfiguration(): CoreGatewayLogDeliveryConfiguration | undefined {
        return this['log_delivery_configuration'];
    }
    public withAgentGatewayId(agentGatewayId: string): ShowCustomModelProviderGatewayDetails {
        this['agent_gateway_id'] = agentGatewayId;
        return this;
    }
    public set agentGatewayId(agentGatewayId: string  | undefined) {
        this['agent_gateway_id'] = agentGatewayId;
    }
    public get agentGatewayId(): string | undefined {
        return this['agent_gateway_id'];
    }
    public withDescription(description: string): ShowCustomModelProviderGatewayDetails {
        this['description'] = description;
        return this;
    }
    public withTags(tags: Array<CoreGatewayTag>): ShowCustomModelProviderGatewayDetails {
        this['tags'] = tags;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum ShowCustomModelProviderGatewayDetailsInboundAuthorizerTypeEnum {
    IAM = 'iam',
    API_KEY = 'api_key'
}
