

export class AssistAuthConfigStrategy {
    private 'config_id'?: string;
    public name?: string;
    public priority?: number;
    private 'auth_type'?: string;
    private 'access_mode'?: string;
    public description?: string;
    public enabled?: boolean;
    private 'object_count'?: number;
    public constructor() { 
    }
    public withConfigId(configId: string): AssistAuthConfigStrategy {
        this['config_id'] = configId;
        return this;
    }
    public set configId(configId: string  | undefined) {
        this['config_id'] = configId;
    }
    public get configId(): string | undefined {
        return this['config_id'];
    }
    public withName(name: string): AssistAuthConfigStrategy {
        this['name'] = name;
        return this;
    }
    public withPriority(priority: number): AssistAuthConfigStrategy {
        this['priority'] = priority;
        return this;
    }
    public withAuthType(authType: string): AssistAuthConfigStrategy {
        this['auth_type'] = authType;
        return this;
    }
    public set authType(authType: string  | undefined) {
        this['auth_type'] = authType;
    }
    public get authType(): string | undefined {
        return this['auth_type'];
    }
    public withAccessMode(accessMode: string): AssistAuthConfigStrategy {
        this['access_mode'] = accessMode;
        return this;
    }
    public set accessMode(accessMode: string  | undefined) {
        this['access_mode'] = accessMode;
    }
    public get accessMode(): string | undefined {
        return this['access_mode'];
    }
    public withDescription(description: string): AssistAuthConfigStrategy {
        this['description'] = description;
        return this;
    }
    public withEnabled(enabled: boolean): AssistAuthConfigStrategy {
        this['enabled'] = enabled;
        return this;
    }
    public withObjectCount(objectCount: number): AssistAuthConfigStrategy {
        this['object_count'] = objectCount;
        return this;
    }
    public set objectCount(objectCount: number  | undefined) {
        this['object_count'] = objectCount;
    }
    public get objectCount(): number | undefined {
        return this['object_count'];
    }
}