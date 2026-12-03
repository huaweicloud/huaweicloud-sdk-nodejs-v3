

export class ShowAssistAuthConfigRequest {
    private 'main_auth_config_id'?: string;
    private 'config_id'?: string;
    public constructor() { 
    }
    public withMainAuthConfigId(mainAuthConfigId: string): ShowAssistAuthConfigRequest {
        this['main_auth_config_id'] = mainAuthConfigId;
        return this;
    }
    public set mainAuthConfigId(mainAuthConfigId: string  | undefined) {
        this['main_auth_config_id'] = mainAuthConfigId;
    }
    public get mainAuthConfigId(): string | undefined {
        return this['main_auth_config_id'];
    }
    public withConfigId(configId: string): ShowAssistAuthConfigRequest {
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