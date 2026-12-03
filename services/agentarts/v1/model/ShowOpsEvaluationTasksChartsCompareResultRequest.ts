

export class ShowOpsEvaluationTasksChartsCompareResultRequest {
    private 'task_id'?: string;
    private 'task_ids'?: string;
    public constructor(taskId?: string, taskIds?: string) { 
        this['task_id'] = taskId;
        this['task_ids'] = taskIds;
    }
    public withTaskId(taskId: string): ShowOpsEvaluationTasksChartsCompareResultRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withTaskIds(taskIds: string): ShowOpsEvaluationTasksChartsCompareResultRequest {
        this['task_ids'] = taskIds;
        return this;
    }
    public set taskIds(taskIds: string  | undefined) {
        this['task_ids'] = taskIds;
    }
    public get taskIds(): string | undefined {
        return this['task_ids'];
    }
}