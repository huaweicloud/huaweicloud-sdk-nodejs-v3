

export class ShowOpsEvaluationModelRequest {
    private 'model_id'?: string;
    public constructor(modelId?: string) { 
        this['model_id'] = modelId;
    }
    public withModelId(modelId: string): ShowOpsEvaluationModelRequest {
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