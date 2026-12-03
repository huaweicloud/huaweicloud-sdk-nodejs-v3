import { CoreGatewayTag } from './CoreGatewayTag';
import { ListModelProxiesItem } from './ListModelProxiesItem';

import { SdkResponse } from "@huaweicloud/huaweicloud-sdk-core/SdkResponse";

export class CreateModelProxyResponse extends SdkResponse {
    private 'gateway_id'?: string;
    public name?: string;
    public description?: string;
    private 'endpoint_url'?: string;
    private 'inbound_authorizer_type'?: CreateModelProxyResponseInboundAuthorizerTypeEnum | string;
    public tags?: Array<CoreGatewayTag>;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    private 'custom_model_provider_id'?: string;
    public constructor() { 
        super();
    }
    public withGatewayId(gatewayId: string): CreateModelProxyResponse {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withName(name: string): CreateModelProxyResponse {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): CreateModelProxyResponse {
        this['description'] = description;
        return this;
    }
    public withEndpointUrl(endpointUrl: string): CreateModelProxyResponse {
        this['endpoint_url'] = endpointUrl;
        return this;
    }
    public set endpointUrl(endpointUrl: string  | undefined) {
        this['endpoint_url'] = endpointUrl;
    }
    public get endpointUrl(): string | undefined {
        return this['endpoint_url'];
    }
    public withInboundAuthorizerType(inboundAuthorizerType: CreateModelProxyResponseInboundAuthorizerTypeEnum | string): CreateModelProxyResponse {
        this['inbound_authorizer_type'] = inboundAuthorizerType;
        return this;
    }
    public set inboundAuthorizerType(inboundAuthorizerType: CreateModelProxyResponseInboundAuthorizerTypeEnum | string  | undefined) {
        this['inbound_authorizer_type'] = inboundAuthorizerType;
    }
    public get inboundAuthorizerType(): CreateModelProxyResponseInboundAuthorizerTypeEnum | string | undefined {
        return this['inbound_authorizer_type'];
    }
    public withTags(tags: Array<CoreGatewayTag>): CreateModelProxyResponse {
        this['tags'] = tags;
        return this;
    }
    public withCreatedAt(createdAt: Date): CreateModelProxyResponse {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): CreateModelProxyResponse {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
    public withCustomModelProviderId(customModelProviderId: string): CreateModelProxyResponse {
        this['custom_model_provider_id'] = customModelProviderId;
        return this;
    }
    public set customModelProviderId(customModelProviderId: string  | undefined) {
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public get customModelProviderId(): string | undefined {
        return this['custom_model_provider_id'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CreateModelProxyResponseInboundAuthorizerTypeEnum {
    IAM = 'iam',
    API_KEY = 'api_key'
}
