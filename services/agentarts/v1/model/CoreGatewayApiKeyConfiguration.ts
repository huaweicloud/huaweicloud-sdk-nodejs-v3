

export class CoreGatewayApiKeyConfiguration {
    private 'api_key_name'?: string;
    private 'api_key'?: string;
    public constructor(apiKeyName?: string) { 
        this['api_key_name'] = apiKeyName;
    }
    public withApiKeyName(apiKeyName: string): CoreGatewayApiKeyConfiguration {
        this['api_key_name'] = apiKeyName;
        return this;
    }
    public set apiKeyName(apiKeyName: string  | undefined) {
        this['api_key_name'] = apiKeyName;
    }
    public get apiKeyName(): string | undefined {
        return this['api_key_name'];
    }
    public withApiKey(apiKey: string): CoreGatewayApiKeyConfiguration {
        this['api_key'] = apiKey;
        return this;
    }
    public set apiKey(apiKey: string  | undefined) {
        this['api_key'] = apiKey;
    }
    public get apiKey(): string | undefined {
        return this['api_key'];
    }
}