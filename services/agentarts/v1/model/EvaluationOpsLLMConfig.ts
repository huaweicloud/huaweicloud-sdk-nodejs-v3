import { EvaluationOpsModelConfig } from './EvaluationOpsModelConfig';


export class EvaluationOpsLLMConfig {
    private 'system_prompt'?: string;
    private 'model_config'?: EvaluationOpsModelConfig;
    public constructor() { 
    }
    public withSystemPrompt(systemPrompt: string): EvaluationOpsLLMConfig {
        this['system_prompt'] = systemPrompt;
        return this;
    }
    public set systemPrompt(systemPrompt: string  | undefined) {
        this['system_prompt'] = systemPrompt;
    }
    public get systemPrompt(): string | undefined {
        return this['system_prompt'];
    }
    public withModelConfig(modelConfig: EvaluationOpsModelConfig): EvaluationOpsLLMConfig {
        this['model_config'] = modelConfig;
        return this;
    }
    public set modelConfig(modelConfig: EvaluationOpsModelConfig  | undefined) {
        this['model_config'] = modelConfig;
    }
    public get modelConfig(): EvaluationOpsModelConfig | undefined {
        return this['model_config'];
    }
}