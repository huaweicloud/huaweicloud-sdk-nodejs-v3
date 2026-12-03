import { BatchCreateCoreGatewayTagsRequestBody } from './BatchCreateCoreGatewayTagsRequestBody';


export class BatchCreateCoreGatewayTagsRequest {
    private 'gateway_id'?: string;
    public body?: BatchCreateCoreGatewayTagsRequestBody;
    public constructor(gatewayId?: string) { 
        this['gateway_id'] = gatewayId;
    }
    public withGatewayId(gatewayId: string): BatchCreateCoreGatewayTagsRequest {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withBody(body: BatchCreateCoreGatewayTagsRequestBody): BatchCreateCoreGatewayTagsRequest {
        this['body'] = body;
        return this;
    }
}