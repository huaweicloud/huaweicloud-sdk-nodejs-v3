

export class BatchDeleteAssistAuthConfigRequest {
    private 'config_ids'?: Array<string>;
    public constructor() { 
    }
    public withConfigIds(configIds: Array<string>): BatchDeleteAssistAuthConfigRequest {
        this['config_ids'] = configIds;
        return this;
    }
    public set configIds(configIds: Array<string>  | undefined) {
        this['config_ids'] = configIds;
    }
    public get configIds(): Array<string> | undefined {
        return this['config_ids'];
    }
}