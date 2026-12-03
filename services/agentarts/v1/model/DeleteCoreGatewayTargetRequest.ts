

export class DeleteCoreGatewayTargetRequest {
    private 'gateway_id'?: string;
    private 'target_id'?: string;
    public constructor(gatewayId?: string, targetId?: string) { 
        this['gateway_id'] = gatewayId;
        this['target_id'] = targetId;
    }
    public withGatewayId(gatewayId: string): DeleteCoreGatewayTargetRequest {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withTargetId(targetId: string): DeleteCoreGatewayTargetRequest {
        this['target_id'] = targetId;
        return this;
    }
    public set targetId(targetId: string  | undefined) {
        this['target_id'] = targetId;
    }
    public get targetId(): string | undefined {
        return this['target_id'];
    }
}