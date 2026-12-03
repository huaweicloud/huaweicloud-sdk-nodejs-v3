import { CreateCoreGatewayTargetRequestBody } from './CreateCoreGatewayTargetRequestBody';


export class CreateCoreGatewayTargetRequest {
    private 'gateway_id'?: string;
    public body?: CreateCoreGatewayTargetRequestBody;
    public constructor(gatewayId?: string) { 
        this['gateway_id'] = gatewayId;
    }
    public withGatewayId(gatewayId: string): CreateCoreGatewayTargetRequest {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withBody(body: CreateCoreGatewayTargetRequestBody): CreateCoreGatewayTargetRequest {
        this['body'] = body;
        return this;
    }
}