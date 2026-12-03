

export class ShowOpsEvaluationTaskRequest {
    private 'task_id'?: string;
    public name?: string;
    public constructor(taskId?: string) { 
        this['task_id'] = taskId;
    }
    public withTaskId(taskId: string): ShowOpsEvaluationTaskRequest {
        this['task_id'] = taskId;
        return this;
    }
    public set taskId(taskId: string  | undefined) {
        this['task_id'] = taskId;
    }
    public get taskId(): string | undefined {
        return this['task_id'];
    }
    public withName(name: string): ShowOpsEvaluationTaskRequest {
        this['name'] = name;
        return this;
    }
}