import { BatchDeleteCoreGatewayTagsRequestBody } from './BatchDeleteCoreGatewayTagsRequestBody';


export class BatchDeleteCoreGatewayTagsRequest {
    private 'gateway_id'?: string;
    public body?: BatchDeleteCoreGatewayTagsRequestBody;
    public constructor(gatewayId?: string) { 
        this['gateway_id'] = gatewayId;
    }
    public withGatewayId(gatewayId: string): BatchDeleteCoreGatewayTagsRequest {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withBody(body: BatchDeleteCoreGatewayTagsRequestBody): BatchDeleteCoreGatewayTagsRequest {
        this['body'] = body;
        return this;
    }
}