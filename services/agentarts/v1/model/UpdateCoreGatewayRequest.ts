import { UpdateCoreGatewayRequestBody } from './UpdateCoreGatewayRequestBody';


export class UpdateCoreGatewayRequest {
    private 'gateway_id'?: string;
    public body?: UpdateCoreGatewayRequestBody;
    public constructor(gatewayId?: string) { 
        this['gateway_id'] = gatewayId;
    }
    public withGatewayId(gatewayId: string): UpdateCoreGatewayRequest {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withBody(body: UpdateCoreGatewayRequestBody): UpdateCoreGatewayRequest {
        this['body'] = body;
        return this;
    }
}