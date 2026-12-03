

export class CoreModelProxyDetails {
    private 'custom_model_provider_id'?: string;
    private 'gateway_id'?: string;
    public constructor(customModelProviderId?: string, gatewayId?: string) { 
        this['custom_model_provider_id'] = customModelProviderId;
        this['gateway_id'] = gatewayId;
    }
    public withCustomModelProviderId(customModelProviderId: string): CoreModelProxyDetails {
        this['custom_model_provider_id'] = customModelProviderId;
        return this;
    }
    public set customModelProviderId(customModelProviderId: string  | undefined) {
        this['custom_model_provider_id'] = customModelProviderId;
    }
    public get customModelProviderId(): string | undefined {
        return this['custom_model_provider_id'];
    }
    public withGatewayId(gatewayId: string): CoreModelProxyDetails {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
}