

export class ListAssistAuthConfigsRequest {
    private 'config_id'?: string;
    public name?: string;
    private 'auth_type'?: string;
    public enabled?: boolean;
    private 'access_mode'?: string;
    public priority?: number;
    public keyword?: string;
    public offset?: number;
    public limit?: number;
    public constructor() { 
    }
    public withConfigId(configId: string): ListAssistAuthConfigsRequest {
        this['config_id'] = configId;
        return this;
    }
    public set configId(configId: string  | undefined) {
        this['config_id'] = configId;
    }
    public get configId(): string | undefined {
        return this['config_id'];
    }
    public withName(name: string): ListAssistAuthConfigsRequest {
        this['name'] = name;
        return this;
    }
    public withAuthType(authType: string): ListAssistAuthConfigsRequest {
        this['auth_type'] = authType;
        return this;
    }
    public set authType(authType: string  | undefined) {
        this['auth_type'] = authType;
    }
    public get authType(): string | undefined {
        return this['auth_type'];
    }
    public withEnabled(enabled: boolean): ListAssistAuthConfigsRequest {
        this['enabled'] = enabled;
        return this;
    }
    public withAccessMode(accessMode: string): ListAssistAuthConfigsRequest {
        this['access_mode'] = accessMode;
        return this;
    }
    public set accessMode(accessMode: string  | undefined) {
        this['access_mode'] = accessMode;
    }
    public get accessMode(): string | undefined {
        return this['access_mode'];
    }
    public withPriority(priority: number): ListAssistAuthConfigsRequest {
        this['priority'] = priority;
        return this;
    }
    public withKeyword(keyword: string): ListAssistAuthConfigsRequest {
        this['keyword'] = keyword;
        return this;
    }
    public withOffset(offset: number): ListAssistAuthConfigsRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ListAssistAuthConfigsRequest {
        this['limit'] = limit;
        return this;
    }
}