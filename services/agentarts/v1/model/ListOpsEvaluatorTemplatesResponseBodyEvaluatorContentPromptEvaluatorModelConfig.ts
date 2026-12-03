

export class ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorModelConfig {
    private 'model_id'?: string;
    public temperature?: number;
    public constructor() { 
    }
    public withModelId(modelId: string): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorModelConfig {
        this['model_id'] = modelId;
        return this;
    }
    public set modelId(modelId: string  | undefined) {
        this['model_id'] = modelId;
    }
    public get modelId(): string | undefined {
        return this['model_id'];
    }
    public withTemperature(temperature: number): ListOpsEvaluatorTemplatesResponseBodyEvaluatorContentPromptEvaluatorModelConfig {
        this['temperature'] = temperature;
        return this;
    }
}