

export class OpsTuningTrainAgent {
    public id?: string;
    public version?: string;
    private 'model_provider_id'?: string;
    private 'model_id'?: string;
    public constructor() { 
    }
    public withId(id: string): OpsTuningTrainAgent {
        this['id'] = id;
        return this;
    }
    public withVersion(version: string): OpsTuningTrainAgent {
        this['version'] = version;
        return this;
    }
    public withModelProviderId(modelProviderId: string): OpsTuningTrainAgent {
        this['model_provider_id'] = modelProviderId;
        return this;
    }
    public set modelProviderId(modelProviderId: string  | undefined) {
        this['model_provider_id'] = modelProviderId;
    }
    public get modelProviderId(): string | undefined {
        return this['model_provider_id'];
    }
    public withModelId(modelId: string): OpsTuningTrainAgent {
        this['model_id'] = modelId;
        return this;
    }
    public set modelId(modelId: string  | undefined) {
        this['model_id'] = modelId;
    }
    public get modelId(): string | undefined {
        return this['model_id'];
    }
}