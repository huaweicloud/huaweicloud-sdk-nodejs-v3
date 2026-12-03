import { UpdateCoreGatewayTargetRequestBody } from './UpdateCoreGatewayTargetRequestBody';


export class UpdateCoreGatewayTargetRequest {
    private 'gateway_id'?: string;
    private 'target_id'?: string;
    public body?: UpdateCoreGatewayTargetRequestBody;
    public constructor(gatewayId?: string, targetId?: string) { 
        this['gateway_id'] = gatewayId;
        this['target_id'] = targetId;
    }
    public withGatewayId(gatewayId: string): UpdateCoreGatewayTargetRequest {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withTargetId(targetId: string): UpdateCoreGatewayTargetRequest {
        this['target_id'] = targetId;
        return this;
    }
    public set targetId(targetId: string  | undefined) {
        this['target_id'] = targetId;
    }
    public get targetId(): string | undefined {
        return this['target_id'];
    }
    public withBody(body: UpdateCoreGatewayTargetRequestBody): UpdateCoreGatewayTargetRequest {
        this['body'] = body;
        return this;
    }
}