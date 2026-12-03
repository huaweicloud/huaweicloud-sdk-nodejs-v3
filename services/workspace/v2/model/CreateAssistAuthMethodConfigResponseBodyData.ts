

export class CreateAssistAuthMethodConfigResponseBodyData {
    private 'config_id'?: string;
    public constructor() { 
    }
    public withConfigId(configId: string): CreateAssistAuthMethodConfigResponseBodyData {
        this['config_id'] = configId;
        return this;
    }
    public set configId(configId: string  | undefined) {
        this['config_id'] = configId;
    }
    public get configId(): string | undefined {
        return this['config_id'];
    }
}