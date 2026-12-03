import { UpdateModelProxyRequestBody } from './UpdateModelProxyRequestBody';


export class UpdateModelProxyRequest {
    private 'gateway_id'?: string;
    public body?: UpdateModelProxyRequestBody;
    public constructor(gatewayId?: string) { 
        this['gateway_id'] = gatewayId;
    }
    public withGatewayId(gatewayId: string): UpdateModelProxyRequest {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withBody(body: UpdateModelProxyRequestBody): UpdateModelProxyRequest {
        this['body'] = body;
        return this;
    }
}