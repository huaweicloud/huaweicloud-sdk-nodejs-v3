import { CoreGatewayTag } from './CoreGatewayTag';


export class ListModelProxiesItem {
    private 'gateway_id'?: string;
    public name?: string;
    public description?: string;
    private 'endpoint_url'?: string;
    private 'inbound_authorizer_type'?: ListModelProxiesItemInboundAuthorizerTypeEnum | string;
    public tags?: Array<CoreGatewayTag>;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor() { 
    }
    public withGatewayId(gatewayId: string): ListModelProxiesItem {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withName(name: string): ListModelProxiesItem {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): ListModelProxiesItem {
        this['description'] = description;
        return this;
    }
    public withEndpointUrl(endpointUrl: string): ListModelProxiesItem {
        this['endpoint_url'] = endpointUrl;
        return this;
    }
    public set endpointUrl(endpointUrl: string  | undefined) {
        this['endpoint_url'] = endpointUrl;
    }
    public get endpointUrl(): string | undefined {
        return this['endpoint_url'];
    }
    public withInboundAuthorizerType(inboundAuthorizerType: ListModelProxiesItemInboundAuthorizerTypeEnum | string): ListModelProxiesItem {
        this['inbound_authorizer_type'] = inboundAuthorizerType;
        return this;
    }
    public set inboundAuthorizerType(inboundAuthorizerType: ListModelProxiesItemInboundAuthorizerTypeEnum | string  | undefined) {
        this['inbound_authorizer_type'] = inboundAuthorizerType;
    }
    public get inboundAuthorizerType(): ListModelProxiesItemInboundAuthorizerTypeEnum | string | undefined {
        return this['inbound_authorizer_type'];
    }
    public withTags(tags: Array<CoreGatewayTag>): ListModelProxiesItem {
        this['tags'] = tags;
        return this;
    }
    public withCreatedAt(createdAt: Date): ListModelProxiesItem {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): ListModelProxiesItem {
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
export enum ListModelProxiesItemInboundAuthorizerTypeEnum {
    IAM = 'iam',
    API_KEY = 'api_key'
}
