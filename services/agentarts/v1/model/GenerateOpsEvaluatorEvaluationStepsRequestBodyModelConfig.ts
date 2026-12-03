

export class GenerateOpsEvaluatorEvaluationStepsRequestBodyModelConfig {
    private 'model_id'?: string;
    private 'max_tokens'?: number;
    public temperature?: number;
    private 'top_p'?: number;
    public constructor(modelId?: string) { 
        this['model_id'] = modelId;
    }
    public withModelId(modelId: string): GenerateOpsEvaluatorEvaluationStepsRequestBodyModelConfig {
        this['model_id'] = modelId;
        return this;
    }
    public set modelId(modelId: string  | undefined) {
        this['model_id'] = modelId;
    }
    public get modelId(): string | undefined {
        return this['model_id'];
    }
    public withMaxTokens(maxTokens: number): GenerateOpsEvaluatorEvaluationStepsRequestBodyModelConfig {
        this['max_tokens'] = maxTokens;
        return this;
    }
    public set maxTokens(maxTokens: number  | undefined) {
        this['max_tokens'] = maxTokens;
    }
    public get maxTokens(): number | undefined {
        return this['max_tokens'];
    }
    public withTemperature(temperature: number): GenerateOpsEvaluatorEvaluationStepsRequestBodyModelConfig {
        this['temperature'] = temperature;
        return this;
    }
    public withTopP(topP: number): GenerateOpsEvaluatorEvaluationStepsRequestBodyModelConfig {
        this['top_p'] = topP;
        return this;
    }
    public set topP(topP: number  | undefined) {
        this['top_p'] = topP;
    }
    public get topP(): number | undefined {
        return this['top_p'];
    }
}