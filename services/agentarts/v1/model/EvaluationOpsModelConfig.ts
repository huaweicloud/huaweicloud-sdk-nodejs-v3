

export class EvaluationOpsModelConfig {
    private 'model_id'?: string;
    private 'model_name'?: string;
    public temperature?: number;
    private 'max_tokens'?: number;
    private 'top_p'?: number;
    private 'frequency_penalty'?: number;
    public constructor() { 
    }
    public withModelId(modelId: string): EvaluationOpsModelConfig {
        this['model_id'] = modelId;
        return this;
    }
    public set modelId(modelId: string  | undefined) {
        this['model_id'] = modelId;
    }
    public get modelId(): string | undefined {
        return this['model_id'];
    }
    public withModelName(modelName: string): EvaluationOpsModelConfig {
        this['model_name'] = modelName;
        return this;
    }
    public set modelName(modelName: string  | undefined) {
        this['model_name'] = modelName;
    }
    public get modelName(): string | undefined {
        return this['model_name'];
    }
    public withTemperature(temperature: number): EvaluationOpsModelConfig {
        this['temperature'] = temperature;
        return this;
    }
    public withMaxTokens(maxTokens: number): EvaluationOpsModelConfig {
        this['max_tokens'] = maxTokens;
        return this;
    }
    public set maxTokens(maxTokens: number  | undefined) {
        this['max_tokens'] = maxTokens;
    }
    public get maxTokens(): number | undefined {
        return this['max_tokens'];
    }
    public withTopP(topP: number): EvaluationOpsModelConfig {
        this['top_p'] = topP;
        return this;
    }
    public set topP(topP: number  | undefined) {
        this['top_p'] = topP;
    }
    public get topP(): number | undefined {
        return this['top_p'];
    }
    public withFrequencyPenalty(frequencyPenalty: number): EvaluationOpsModelConfig {
        this['frequency_penalty'] = frequencyPenalty;
        return this;
    }
    public set frequencyPenalty(frequencyPenalty: number  | undefined) {
        this['frequency_penalty'] = frequencyPenalty;
    }
    public get frequencyPenalty(): number | undefined {
        return this['frequency_penalty'];
    }
}