

export class CoreAgentProjectModelConfig {
    private 'provider_id'?: string;
    private 'provider_name'?: string;
    private 'model_id'?: string;
    private 'model_name'?: string;
    private 'gateway_id'?: string;
    private 'gateway_name'?: string;
    public constructor() { 
    }
    public withProviderId(providerId: string): CoreAgentProjectModelConfig {
        this['provider_id'] = providerId;
        return this;
    }
    public set providerId(providerId: string  | undefined) {
        this['provider_id'] = providerId;
    }
    public get providerId(): string | undefined {
        return this['provider_id'];
    }
    public withProviderName(providerName: string): CoreAgentProjectModelConfig {
        this['provider_name'] = providerName;
        return this;
    }
    public set providerName(providerName: string  | undefined) {
        this['provider_name'] = providerName;
    }
    public get providerName(): string | undefined {
        return this['provider_name'];
    }
    public withModelId(modelId: string): CoreAgentProjectModelConfig {
        this['model_id'] = modelId;
        return this;
    }
    public set modelId(modelId: string  | undefined) {
        this['model_id'] = modelId;
    }
    public get modelId(): string | undefined {
        return this['model_id'];
    }
    public withModelName(modelName: string): CoreAgentProjectModelConfig {
        this['model_name'] = modelName;
        return this;
    }
    public set modelName(modelName: string  | undefined) {
        this['model_name'] = modelName;
    }
    public get modelName(): string | undefined {
        return this['model_name'];
    }
    public withGatewayId(gatewayId: string): CoreAgentProjectModelConfig {
        this['gateway_id'] = gatewayId;
        return this;
    }
    public set gatewayId(gatewayId: string  | undefined) {
        this['gateway_id'] = gatewayId;
    }
    public get gatewayId(): string | undefined {
        return this['gateway_id'];
    }
    public withGatewayName(gatewayName: string): CoreAgentProjectModelConfig {
        this['gateway_name'] = gatewayName;
        return this;
    }
    public set gatewayName(gatewayName: string  | undefined) {
        this['gateway_name'] = gatewayName;
    }
    public get gatewayName(): string | undefined {
        return this['gateway_name'];
    }
}