

export class OpsThirdPartyAgentAuthConfig {
    public type?: OpsThirdPartyAgentAuthConfigTypeEnum | string;
    private 'api_key'?: string;
    private 'api_key_position'?: OpsThirdPartyAgentAuthConfigApiKeyPositionEnum | string;
    private 'api_key_name'?: string;
    public constructor(type?: string) { 
        this['type'] = type;
    }
    public withType(type: OpsThirdPartyAgentAuthConfigTypeEnum | string): OpsThirdPartyAgentAuthConfig {
        this['type'] = type;
        return this;
    }
    public withApiKey(apiKey: string): OpsThirdPartyAgentAuthConfig {
        this['api_key'] = apiKey;
        return this;
    }
    public set apiKey(apiKey: string  | undefined) {
        this['api_key'] = apiKey;
    }
    public get apiKey(): string | undefined {
        return this['api_key'];
    }
    public withApiKeyPosition(apiKeyPosition: OpsThirdPartyAgentAuthConfigApiKeyPositionEnum | string): OpsThirdPartyAgentAuthConfig {
        this['api_key_position'] = apiKeyPosition;
        return this;
    }
    public set apiKeyPosition(apiKeyPosition: OpsThirdPartyAgentAuthConfigApiKeyPositionEnum | string  | undefined) {
        this['api_key_position'] = apiKeyPosition;
    }
    public get apiKeyPosition(): OpsThirdPartyAgentAuthConfigApiKeyPositionEnum | string | undefined {
        return this['api_key_position'];
    }
    public withApiKeyName(apiKeyName: string): OpsThirdPartyAgentAuthConfig {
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

/**
    * @export
    * @enum {string}
    */
export enum OpsThirdPartyAgentAuthConfigTypeEnum {
    API_KEY = 'API_KEY',
    NONE = 'NONE'
}
/**
    * @export
    * @enum {string}
    */
export enum OpsThirdPartyAgentAuthConfigApiKeyPositionEnum {
    HEADER = 'HEADER',
    QUERY = 'QUERY'
}
