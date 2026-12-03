

export class ListCoreGatewaySupportedFeaturesRequest {
    private 'gateway_id'?: string;
    public limit?: number;
    public offset?: number;
    public constructor() { 
    }
    public withGatewayId(gatewayId: string): ListCoreGatewaySupportedFeaturesRequest {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withLimit(limit: number): ListCoreGatewaySupportedFeaturesRequest {
        this['limit'] = limit;
        return this;
    }
    public withOffset(offset: number): ListCoreGatewaySupportedFeaturesRequest {
        this['offset'] = offset;
        return this;
    }
}