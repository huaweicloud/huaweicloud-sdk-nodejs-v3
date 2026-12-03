

export class ListCoreGatewayTargetsRequest {
    private 'gateway_id'?: string;
    public limit?: number;
    public offset?: number;
    public constructor(gatewayId?: string) { 
        this['gateway_id'] = gatewayId;
    }
    public withGatewayId(gatewayId: string): ListCoreGatewayTargetsRequest {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withLimit(limit: number): ListCoreGatewayTargetsRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCoreGatewayTargetsRequest {
        this['offset'] = offset;
        return this;
    }
}