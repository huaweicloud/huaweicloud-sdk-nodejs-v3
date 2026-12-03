

export class ShowOpsEvaluationTaskResponseBodyDataUsage {
    private 'task_id'?: string;
    private 'prompt_tokens'?: number;
    private 'completion_tokens'?: number;
    private 'total_tokens'?: number;
    public constructor() { 
    }
    public withTaskId(taskId: string): ShowOpsEvaluationTaskResponseBodyDataUsage {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withPromptTokens(promptTokens: number): ShowOpsEvaluationTaskResponseBodyDataUsage {
        this['prompt_tokens'] = promptTokens;
        return this;
    }
    public set promptTokens(promptTokens: number  | undefined) {
        this['prompt_tokens'] = promptTokens;
    }
    public get promptTokens(): number | undefined {
        return this['prompt_tokens'];
    }
    public withCompletionTokens(completionTokens: number): ShowOpsEvaluationTaskResponseBodyDataUsage {
        this['completion_tokens'] = completionTokens;
        return this;
    }
    public set completionTokens(completionTokens: number  | undefined) {
        this['completion_tokens'] = completionTokens;
    }
    public get completionTokens(): number | undefined {
        return this['completion_tokens'];
    }
    public withTotalTokens(totalTokens: number): ShowOpsEvaluationTaskResponseBodyDataUsage {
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