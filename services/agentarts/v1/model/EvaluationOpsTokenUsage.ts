

export class EvaluationOpsTokenUsage {
    private 'prompt_tokens'?: number;
    private 'completion_tokens'?: number;
    private 'total_tokens'?: number;
    public constructor() { 
    }
    public withPromptTokens(promptTokens: number): EvaluationOpsTokenUsage {
        this['prompt_tokens'] = promptTokens;
        return this;
    }
    public set promptTokens(promptTokens: number  | undefined) {
        this['prompt_tokens'] = promptTokens;
    }
    public get promptTokens(): number | undefined {
        return this['prompt_tokens'];
    }
    public withCompletionTokens(completionTokens: number): EvaluationOpsTokenUsage {
        this['completion_tokens'] = completionTokens;
        return this;
    }
    public set completionTokens(completionTokens: number  | undefined) {
        this['completion_tokens'] = completionTokens;
    }
    public get completionTokens(): number | undefined {
        return this['completion_tokens'];
    }
    public withTotalTokens(totalTokens: number): EvaluationOpsTokenUsage {
        this['total_tokens'] = totalTokens;
        return this;
    }
    public set totalTokens(totalTokens: number  | undefined) {
        this['total_tokens'] = totalTokens;
    }
    public get totalTokens(): number | undefined {
        return this['total_tokens'];
    }
}