

export class CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuthApiKeys {
    private 'api_key'?: string;
    private 'api_key_name'?: string;
    public constructor() { 
    }
    public withApiKey(apiKey: string): CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuthApiKeys {
        this['api_key'] = apiKey;
        return this;
    }
    public set apiKey(apiKey: string  | undefined) {
        this['api_key'] = apiKey;
    }
    public get apiKey(): string | undefined {
        return this['api_key'];
    }
    public withApiKeyName(apiKeyName: string): CoreAgentIdentityConfigurationAuthorizerConfigurationKeyAuthApiKeys {
        this['api_key_name'] = apiKeyName;
        return this;
    }
    public set apiKeyName(apiKeyName: string  | undefined) {
        this['api_key_name'] = apiKeyName;
    }
    public get apiKeyName(): string | undefined {
        return this['api_key_name'];
    }
}