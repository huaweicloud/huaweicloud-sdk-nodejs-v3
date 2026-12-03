

export class ShowOpsEvaluationTasksCompareResultRequest {
    private 'task_id'?: string;
    private 'task_ids'?: string;
    public offset?: number;
    public limit?: number;
    public constructor(taskId?: string, taskIds?: string) { 
        this['task_id'] = taskId;
        this['task_ids'] = taskIds;
    }
    public withTaskId(taskId: string): ShowOpsEvaluationTasksCompareResultRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withTaskIds(taskIds: string): ShowOpsEvaluationTasksCompareResultRequest {
        this['task_ids'] = taskIds;
        return this;
    }
    public set taskIds(taskIds: string  | undefined) {
        this['task_ids'] = taskIds;
    }
    public get taskIds(): string | undefined {
        return this['task_ids'];
    }
    public withOffset(offset: number): ShowOpsEvaluationTasksCompareResultRequest {
        this['offset'] = offset;
        return this;
    }
    public withLimit(limit: number): ShowOpsEvaluationTasksCompareResultRequest {
        this['limit'] = limit;
        return this;
    }
}